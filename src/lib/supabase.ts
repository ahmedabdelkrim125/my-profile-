import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface VisitorData {
  user_agent: string;
  referrer: string;
  language: string;
}

export async function trackVisitor(data: VisitorData): Promise<void> {
  try {
    await supabase.from('visitors').insert([data]);
  } catch {
    // silent fail - tracking is non-critical
  }
}

export async function getVisitorCount(): Promise<number> {
  try {
    const { count, error } = await supabase
      .from('visitors')
      .select('*', { count: 'exact', head: true });
    if (error) return 0;
    return count ?? 0;
  } catch {
    return 0;
  }
}
