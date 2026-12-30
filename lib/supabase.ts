import { createBrowserClient } from '@supabase/ssr';
import { createClient as createJsClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export function createClient() {
  if (typeof window === 'undefined') {
    return createJsClient(url, anonKey);
  }
  return createBrowserClient(url, anonKey);
}
