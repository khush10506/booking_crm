import { createClient } from '@supabase/supabase-js';
import ws from 'ws';

const url = (process.env.SUPABASE_URL || '').trim();
const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();

if (!url || !key) {
  console.warn('SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY missing — DB calls will fail.');
}
if (url && !/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(url)) {
  console.warn(`⚠  SUPABASE_URL looks wrong: "${url}". Expected https://<project-ref>.supabase.co`);
}

// Service-role client — bypasses Row Level Security. Server-only.
// `ws` transport is required on Node 20 (Node 22+ has native WebSocket).
export const supabase = createClient(
  url || 'https://placeholder.supabase.co',
  key || 'placeholder',
  {
    auth: { persistSession: false, autoRefreshToken: false },
    realtime: { transport: ws },
  }
);
