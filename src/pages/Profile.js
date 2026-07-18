import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { ShieldAlert, Mail, Globe, Calendar, Settings, User, LogOut, Fingerprint, Key } from 'lucide-react';

const Profile = () => {
  const [admin, setAdmin] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/user/profile')
      .then(res => setAdmin(res.data))
      .catch(err => console.error('Error fetching admin profile', err));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    navigate('/login');
  };

  if (!admin) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#07050f' }}>
      <div className="flex items-center gap-3 text-purple-400 text-sm">
        <Settings size={16} className="animate-spin" /> Loading Authority Profile...
      </div>
    </div>
  );

  const initials = `${admin.first_name?.[0] || ''}${admin.last_name?.[0] || ''}`.toUpperCase();

  return (
    <div className="min-h-screen pb-20" style={{ background: '#07050f', fontFamily: "'Inter', sans-serif" }}>
      {/* Top accent */}
      <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #7c3aed, #4f46e5, #6366f1)' }} />

      {/* Header */}
      <div className="border-b border-slate-800/50 px-6 py-10" style={{ background: 'linear-gradient(160deg, #12082a 0%, #1e0a3c 100%)' }}>
        <div className="max-w-2xl mx-auto flex items-center gap-6">
          <div className="w-20 h-20 rounded-2xl border-2 border-purple-500/30 bg-purple-500/10 flex items-center justify-center text-purple-400 text-2xl font-black">
            {initials}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Key size={12} className="text-purple-400" />
              <p className="text-purple-400 text-[10px] font-bold uppercase tracking-widest">Privileged Access · Super Admin</p>
            </div>
            <h1 className="text-2xl font-black text-white">{admin.first_name} {admin.last_name}</h1>
            <p className="text-purple-300 text-xs font-bold uppercase tracking-widest mt-0.5 capitalize">
              {admin.role} · System Administrator
            </p>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 border border-slate-700 rounded-xl text-slate-400 hover:bg-slate-800/50 text-xs font-bold uppercase tracking-widest transition-colors">
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 pt-6 space-y-4">
        {/* Admin Details */}
        <div className="rounded-2xl overflow-hidden border border-slate-800" style={{ background: '#0f0b1a' }}>
          <div className="px-5 py-3 border-b border-slate-800">
            <h2 className="text-[10px] font-bold text-slate-600 uppercase tracking-widest flex items-center gap-2">
              <User size={12} /> Administrator Details
            </h2>
          </div>
          <div className="p-5 grid grid-cols-2 gap-6">
            {[
              { label: 'Official Email', value: admin.email, icon: <Mail size={14} /> },
              { label: 'Access Level', value: 'Super User / Verifier', icon: <ShieldAlert size={14} /> },
              { label: 'Country Code', value: admin.country_code || '—', icon: <Globe size={14} /> },
              { label: 'Date of Birth', value: admin.dob ? new Date(admin.dob).toLocaleDateString() : '—', icon: <Calendar size={14} /> },
            ].map(item => (
              <div key={item.label}>
                <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">{item.label}</p>
                <p className="text-slate-200 text-sm font-medium flex items-center gap-1.5">
                  <span className="text-slate-600">{item.icon}</span> {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Admin ID */}
        <div className="rounded-2xl p-5 border border-purple-900/30" style={{ background: '#0f0b1a' }}>
          <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-3 flex items-center gap-2">
            <Fingerprint size={12} className="text-purple-400" /> Admin Credentials
          </p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-slate-600 uppercase tracking-widest">Admin ID</p>
              <p className="text-white font-black font-mono mt-1">ADM-{String(admin.id).padStart(5, '0')}</p>
            </div>
            <div className="px-3 py-1 rounded-lg text-purple-400 text-xs font-bold uppercase tracking-wider border border-purple-800"
              style={{ background: 'rgba(124,58,237,0.1)' }}>
              {admin.role}
            </div>
          </div>
        </div>

        {/* System note */}
        <div className="rounded-2xl p-4 border border-slate-800 text-center" style={{ background: '#0a0814' }}>
          <p className="text-[10px] text-slate-700 uppercase tracking-widest">
            Admin Console v2.0 · Actions are irreversible and fully audited
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;