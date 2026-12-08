import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';

export function useBuddyChat(userId, otherId) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const add = useCallback((m) => {
    setMessages((prev) => (prev.some((x) => x.id === m.id) ? prev : [...prev, m]));
  }, []);

  useEffect(() => {
    let cancelled = false;

    supabase
      .from('buddy_messages')
      .select('*')
      .or(
        `and(sender_id.eq.${userId},receiver_id.eq.${otherId}),and(sender_id.eq.${otherId},receiver_id.eq.${userId})`
      )
      .order('created_at', { ascending: true })
      .limit(200)
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) {
          console.error(error);
          setFailed(true);
        } else {
          setMessages(data || []);
        }
        setLoading(false);
      });

    // New messages from the other person arrive live
    const channel = supabase
      .channel(`buddy-chat-${userId}-${otherId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'buddy_messages',
          filter: `receiver_id=eq.${userId}`,
        },
        (payload) => {
          if (payload.new.sender_id === otherId) add(payload.new);
        }
      )
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, [userId, otherId, add]);

  const send = async (text) => {
    const { data, error } = await supabase.rpc('send_buddy_message', {
      to_user: otherId,
      message: text,
    });
    if (error) {
      console.error('send failed:', error);
      return false;
    }
    add(data);
    return true;
  };

  const report = async (messageId) => {
    const { error } = await supabase.rpc('report_buddy_message', { msg_id: messageId });
    if (error) {
      console.error('report failed:', error);
      return false;
    }
    return true;
  };

  return { messages, loading, failed, send, report };
}