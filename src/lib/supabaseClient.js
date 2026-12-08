import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && key);

// Placeholders keep the app loading if .env.local is missing
// (createClient would otherwise throw and blank the whole app).
export const supabase = createClient(url || 'http://localhost', key || 'missing-key');