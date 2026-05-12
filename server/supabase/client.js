import { createClient } from '@supabase/supabase-js';

const url = (process.env.SUPABASE_URL || '').trim();
const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();

if (!url || !key) {
  console.warn('SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY missing — DB calls will fail.');
}
if (url && !/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(url)) {
  console.warn(`⚠  SUPABASE_URL looks wrong: "${url}". Expected something like https://<project-ref>.supabase.co`);
}

// Service-role client — bypasses Row Level Security. Server-only.
export const supabase = createClient(url || 'http://localhost', key || 'placeholder', {
  auth: { persistSession: false, autoRefreshToken: false },
});
