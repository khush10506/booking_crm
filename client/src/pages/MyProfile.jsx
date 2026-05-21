import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { FiCamera, FiSave, FiVideo, FiCheckCircle } from 'react-icons/fi';
import { googleApi, profile } from '../services/endpoints';
import { useAuth } from '../context/AuthContext';

export default function MyProfile() {
  const { user, updateUser } = useAuth();
  const [connected, setConnected] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [preview, setPreview] = useState(user?.profile_image ? `http://localhost:5000${user.profile_image}` : null);
  const [avatarFile, setAvatarFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef();

  useEffect(() => {
    googleApi.status().then((r) => setConnected(r.connected)).catch(() => {});
  }, []);

  const handleAvatar = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setAvatarFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('phone', form.phone);
      if (avatarFile) fd.append('avatar', avatarFile);
      const { user: updated } = await profile.update(fd);
      updateUser(updated);
      setAvatarFile(null);
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const connectGoogle = async () => {
    try {
      const { url } = await googleApi.connectUrl();
      window.location.href = url;
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to start OAuth');
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      {/* Avatar + basic info */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card">
        <h2 className="text-2xl font-bold mb-6">My Profile</h2>

        {/* Avatar picker */}
        <div className="flex items-center gap-5 mb-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-full overflow-hidden bg-hero-gradient grid place-items-center text-white text-3xl font-bold ring-4 ring-white dark:ring-white/10 shadow-lg">
              {preview ? (
                <img src={preview} alt="avatar" className="w-full h-full object-cover" />
              ) : (
                user?.name?.[0]?.toUpperCase()
              )}
            </div>
            <button
              onClick={() => fileRef.current?.click()}
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-brand-500 text-white grid place-items-center shadow hover:bg-brand-600 transition"
            >
              <FiCamera size={13} />
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatar} />
          </div>
          <div>
            <div className="font-semibold text-lg">{user?.name}</div>
            <div className="text-sm text-slate-500">{user?.email}</div>
            <span className="text-xs uppercase mt-1 inline-block text-brand-600 font-semibold bg-brand-50 dark:bg-brand-500/10 px-2 py-0.5 rounded-full">
              {user?.role}
            </span>
          </div>
        </div>

        {/* Edit form */}
        <form onSubmit={save} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full name</label>
            <input
              className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input
              className="input"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 00000 00000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input className="input opacity-60 cursor-not-allowed" value={user?.email} disabled />
          </div>
          <button disabled={saving} className="btn-primary gap-2">
            <FiSave /> {saving ? 'Saving…' : 'Save changes'}
          </button>
        </form>
      </motion.div>

      {/* Google Connect */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card">
        <h3 className="font-semibold mb-1 flex items-center gap-2">
          <FiVideo className="text-brand-500" /> Google Meet &amp; Calendar
        </h3>
        <p className="text-sm text-slate-500 mb-4">
          Connect your Google account to auto-generate Meet links and add events to your calendar for every confirmed paid appointment.
        </p>
        {connected ? (
          <div className="flex items-center gap-2 text-emerald-600 font-medium">
            <FiCheckCircle /> Connected
          </div>
        ) : (
          <button onClick={connectGoogle} className="btn-primary gap-2">
            <svg width="18" height="18" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" fill="#FFC107"/>
              <path d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" fill="#FF3D00"/>
              <path d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0124 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" fill="#4CAF50"/>
              <path d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 01-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" fill="#1976D2"/>
            </svg>
            Connect Google
          </button>
        )}
      </motion.div>
    </div>
  );
}
