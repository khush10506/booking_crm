import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { googleApi } from '../services/endpoints';
import { useAuth } from '../context/AuthContext';
import { FiVideo } from 'react-icons/fi';

export default function MyProfile() {
  const { user } = useAuth();
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    googleApi.status().then((r) => setConnected(r.connected)).catch(() => {});
  }, []);

  const connect = async () => {
    try {
      const { url } = await googleApi.connectUrl();
      window.location.href = url;
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to start OAuth');
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="card">
        <h2 className="text-2xl font-bold mb-4">Profile</h2>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-hero-gradient grid place-items-center text-white text-2xl font-bold">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <div className="text-lg font-semibold">{user?.name}</div>
            <div className="text-sm text-slate-500">{user?.email}</div>
            <div className="text-xs uppercase mt-1 text-brand-600 font-semibold">{user?.role}</div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold mb-1 flex items-center gap-2"><FiVideo /> Google Meet & Calendar</h3>
        <p className="text-sm text-slate-500 mb-4">
          Connect your Google account to auto-generate Meet links and add events to your calendar for every confirmed appointment.
        </p>
        {connected ? (
          <div className="text-emerald-600 font-medium">✅ Connected</div>
        ) : (
          <button onClick={connect} className="btn-primary">Connect Google</button>
        )}
      </div>
    </div>
  );
}
