import jwt from 'jsonwebtoken';
import { google } from 'googleapis';
import { supabase } from '../supabase/client.js';
import { oauthClient } from '../services/googleService.js';

const SCOPES = [
  'https://www.googleapis.com/auth/calendar.events',
  'https://www.googleapis.com/auth/userinfo.email',
];

// GET /api/google/connect — returns OAuth consent URL. State carries our JWT so callback knows who.
export const connect = async (req, res) => {
  const state = jwt.sign({ id: req.user.id }, process.env.JWT_SECRET, { expiresIn: '10m' });
  const url = oauthClient().generateAuthUrl({
    access_type: 'offline',
    prompt: 'consent',
    scope: SCOPES,
    state,
  });
  res.json({ url });
};

// GET /api/google/callback?code=...&state=...
export const callback = async (req, res) => {
  try {
    const { code, state } = req.query;
    if (!code || !state) return res.status(400).send('Missing code/state');
    const { id: userId } = jwt.verify(state, process.env.JWT_SECRET);

    const client = oauthClient();
    const { tokens } = await client.getToken(code);
    if (!tokens.refresh_token) {
      return res.status(400).send('No refresh token returned — revoke previous access and retry.');
    }

    await supabase.from('users').update({ google_refresh_token: tokens.refresh_token }).eq('id', userId);

    const ret = `${process.env.CLIENT_URL || 'http://localhost:5173'}/dashboard?google=connected`;
    res.redirect(ret);
  } catch (err) {
    console.error('google callback error', err);
    res.status(500).send('Google OAuth failed');
  }
};

export const status = async (req, res) => {
  const { data } = await supabase
    .from('users')
    .select('google_refresh_token')
    .eq('id', req.user.id)
    .single();
  res.json({ connected: Boolean(data?.google_refresh_token) });
};
