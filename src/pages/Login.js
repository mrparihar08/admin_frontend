import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { ShieldAlert, Mail, Lock, Eye, EyeOff, Loader2, AlertCircle, Settings } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await api.post('/api/auth/login', { email, password });
      localStorage.setItem('admin_token', response.data.access_token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.detail || 'Authentication failed. Admin credentials required.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex"
      style={{ background: '#07050f', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}
    >
      {/* Left panel */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col p-12 relative overflow-hidden border-r border-purple-900/30"
        style={{ background: 'linear-gradient(160deg, #12082a 0%, #1e0a3c 50%, #1a0f2e 100%)' }}
      >
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #7c3aed, transparent)' }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 blur-3xl"
          style={{ background: 'radial-gradient(circle, #4f46e5, transparent)' }} />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}>
            <ShieldAlert size={20} className="text-white" />
          </div>
          <div>
            <p className="text-white font-black text-lg leading-none">TouristSafe</p>
            <p className="text-purple-400 text-[10px] font-bold uppercase tracking-widest">Admin Console</p>
          </div>
        </div>

        <div className="relative z-10 flex-1 flex flex-col justify-center">
          <h1 className="text-4xl font-black text-white leading-tight mb-4">
            System<br />Administration
          </h1>
          <p className="text-purple-300 text-base leading-relaxed mb-10">
            Manage users, roles, permissions, audit logs, and system configuration from one secure console.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Total Users', value: '4,200+', icon: '👥' },
              { label: 'Audit Events', value: '18K+', icon: '📋' },
              { label: 'Active Roles', value: '4', icon: '🔑' },
              { label: 'System Uptime', value: '99.9%', icon: '⚡' },
            ].map(stat => (
              <div key={stat.label} className="bg-purple-900/20 border border-purple-800/30 rounded-2xl p-4">
                <p className="text-2xl mb-1">{stat.icon}</p>
                <p className="text-white font-black text-xl">{stat.value}</p>
                <p className="text-purple-400 text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-purple-800 text-xs">© 2026 TouristSafe — Admin Console v2.0</p>
      </div>

      {/* Right form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex justify-center mb-10">
            <div className="flex items-center gap-3">
              <ShieldAlert className="text-purple-400" size={28} />
              <div>
                <p className="text-white font-black text-xl leading-none">TouristSafe</p>
                <p className="text-purple-500 text-[10px] uppercase tracking-widest">Admin Console</p>
              </div>
            </div>
          </div>

          <div className="mb-10">
            <p className="text-purple-400 text-xs font-bold uppercase tracking-widest mb-2">Privileged Access</p>
            <h2 className="text-3xl font-black text-white">Admin Sign In</h2>
            <p className="text-gray-600 mt-2 text-sm">System administrators only</p>
          </div>

          {error && (
            <div className="mb-6 flex items-center gap-3 bg-red-950/40 border border-red-900 text-red-400 p-4 rounded-2xl text-sm">
              <AlertCircle size={16} className="shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-2">Admin Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700" size={16} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@touristsafe.gov"
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-900/60 border border-slate-800 rounded-2xl text-sm text-gray-200 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 transition-all placeholder-gray-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700" size={16} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-12 py-3.5 bg-slate-900/60 border border-slate-800 rounded-2xl text-sm text-gray-200 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 transition-all placeholder-gray-700"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-700 hover:text-gray-400">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-2xl font-black text-white flex items-center justify-center gap-2 text-sm transition-all disabled:opacity-50"
              style={{ background: loading ? '#5b21b6' : 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}
            >
              {loading ? <><Loader2 size={16} className="animate-spin" /> Authenticating...</> : <><Settings size={16} /> Access Console</>}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-900 text-center">
            <p className="text-xs text-gray-700">
              Need an admin account?{' '}
              <Link to="/register" className="text-purple-400 hover:text-purple-300 font-bold transition-colors">
                Request Access
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;