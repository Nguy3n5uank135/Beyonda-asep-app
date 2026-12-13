import { useCallback, useEffect, useRef, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../../lib/supabaseClient';
import { useAuth } from '../community/useAuth';
import { MAX_MESSAGE_LENGTH } from './buddyData';

const MAX_MESSAGES = 200;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isUuid(value) {
  return UUID_RE.test(value || '');
}

function shape(row, userId) {
  return {
    id: row.id,
    senderId: row.sender_id,
    recipientId: row.recipient_id,
    body: row.body,
    createdAt: row.created_at,
    isMine: row.sender_id === userId,
  };
}

function isMissingTable(error) {
  const msg = (error?.message || '').toLowerCase();
  const code = error?.code || '';
  // Postgres undefined_table = 42P01; PostgREST also surfaces missing relations.
  return code === '42P01' || msg.includes('buddy_messages') && (msg.includes('does not exist') || msg.includes('schema cache'));
}

export function useBuddyChat(buddyId, initialName = '') {
  const { userId, profile, loading: authLoading } = useAuth();
  const [buddyName, setBuddyName] = useState(initialName);
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error | not-ready
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const seenIdsRef = useRef(new Set());

  // Resolve the buddy's nickname (used when the page is opened directly).
  useEffect(() => {
    if (initialName || !buddyId || !isSupabaseConfigured) return;
    let cancelled = false;

    (async () => {
      // Try a direct profile lookup first.
      const { data, error } = await supabase
        .from('profiles')
        .select('nickname')
        .eq('id', buddyId)
        .maybeSingle();

      if (!cancelled && !error && data?.nickname) {
        setBuddyName(data.nickname);
        return;
      }

      // Fallback: find the name from the match list (works when RLS blocks profiles).
      const { data: matches } = await supabase.rpc('match_buddies', {
        max_count: 50,
        need_time: false,
        need_level: false,
      });
      if (cancelled) return;
      const match = (matches || []).find((m) => m.buddy_id === buddyId);
      if (match?.nickname) setBuddyName(match.nickname);
    })();

    return () => {
      cancelled = true;
    };
  }, [buddyId, initialName]);

  const load = useCallback(async () => {
    if (!userId || !buddyId) return;
    if (!isUuid(buddyId) || buddyId === userId) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    setSendError(false);
    setMessages([]);
    seenIdsRef.current = new Set();

    const { data, error } = await supabase
      .from('buddy_messages')
      .select('id, sender_id, recipient_id, body, created_at')
      .or(
        `and(sender_id.eq.${userId},recipient_id.eq.${buddyId}),and(sender_id.eq.${buddyId},recipient_id.eq.${userId})`
      )
      .order('created_at', { ascending: true })
      .limit(MAX_MESSAGES);

    if (error) {
      console.error('load buddy chat failed:', error);
      setStatus(isMissingTable(error) ? 'not-ready' : 'error');
      return;
    }

    const shaped = (data || []).map((row) => shape(row, userId));
    seenIdsRef.current = new Set(shaped.map((m) => m.id));
    setMessages(shaped);
    setStatus('ready');
  }, [userId, buddyId]);

  useEffect(() => {
    if (!userId || !buddyId || !isSupabaseConfigured) return;
    // Defer so setState happens outside the effect body (react-hooks/set-state-in-effect).
    const timer = setTimeout(() => {
      setBuddyName(initialName);
      setMessages([]);
      seenIdsRef.current = new Set();
      if (!isUuid(buddyId) || buddyId === userId) {
        setStatus('error');
        return;
      }
      void load();
    }, 0);
    return () => clearTimeout(timer);
  }, [userId, buddyId, initialName, load]);

  // Realtime: append new messages that belong to this conversation.
  useEffect(() => {
    if (!userId || !buddyId || !isUuid(buddyId) || buddyId === userId || !isSupabaseConfigured) return;
    if (status !== 'ready') return;

    const channelName = `buddy-chat-${[userId, buddyId].sort().join('-')}`;
    const channel = supabase
      .channel(channelName)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'buddy_messages' },
        (payload) => {
          const row = payload.new;
          if (!row) return;
          const between =
            (row.sender_id === userId && row.recipient_id === buddyId) ||
            (row.sender_id === buddyId && row.recipient_id === userId);
          if (!between) return;
          if (seenIdsRef.current.has(row.id)) return;
          seenIdsRef.current.add(row.id);
          setMessages((prev) => [...prev, shape(row, userId)]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId, buddyId, status]);

  const send = async (text) => {
    const body = text.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!body || !userId || !buddyId || sending) return false;

    setSending(true);
    setSendError(false);

    const { data, error } = await supabase
      .from('buddy_messages')
      .insert({ sender_id: userId, recipient_id: buddyId, body })
      .select('id, sender_id, recipient_id, body, created_at')
      .single();

    setSending(false);

    if (error) {
      console.error('send buddy message failed:', error);
      setSendError(true);
      if (isMissingTable(error)) setStatus('not-ready');
      return false;
    }

    if (data && !seenIdsRef.current.has(data.id)) {
      seenIdsRef.current.add(data.id);
      setMessages((prev) => [...prev, shape(data, userId)]);
    }
    return true;
  };

  return {
    userId,
    profile,
    authLoading,
    buddyName,
    messages,
    status,
    sending,
    sendError,
    send,
    retry: load,
  };
}
