import bcrypt from 'bcryptjs';
import { supabase } from '../supabase/client.js';
import { generateToken } from '../utils/generateToken.js';

const sanitize = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role });

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, password required' });
    }

    const { data: existing } = await supabase.from('users').select('id').eq('email', email).maybeSingle();
    if (existing) return res.status(409).json({ message: 'Email already registered' });

    const hash = await bcrypt.hash(password, 10);
    const safeRole = ['admin', 'support'].includes(role) ? 'user' : (role || 'user');

    const { data: user, error } = await supabase
      .from('users')
      .insert({ name, email: email.toLowerCase(), password: hash, role: safeRole })
      .select('id, name, email, role')
      .single();
    if (error) return res.status(500).json({ message: error.message });

    res.status(201).json({ token: generateToken(user), user: sanitize(user) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { data: user, error } = await supabase
      .from('users')
      .select('id, name, email, role, password')
      .eq('email', (email || '').toLowerCase())
      .maybeSingle();
    if (error) return res.status(500).json({ message: error.message });
    if (!user || !user.password || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    res.json({ token: generateToken(user), user: sanitize(user) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const me = async (req, res) => {
  res.json({ user: req.user });
};

export const updateProfile = async (req, res) => {
  try {
    const { name, phone } = req.body;
    const patch = { updated_at: new Date().toISOString() };
    if (name) patch.name = name;
    if (phone !== undefined) patch.phone = phone;
    if (req.file) patch.profile_image = `/uploads/${req.file.filename}`;

    const { data, error } = await supabase
      .from('users')
      .update(patch)
      .eq('id', req.user.id)
      .select('id, name, email, role, phone, profile_image')
      .single();
    if (error) return res.status(500).json({ message: error.message });
    res.json({ user: data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
