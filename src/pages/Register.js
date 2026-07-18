import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { ShieldAlert, Mail, Lock, User, Eye, EyeOff, Loader2, CheckCircle, AlertCircle, Settings } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    email: '', password: '', first_name: '', last_name: '', dob: '', country_code: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/auth/register', formData);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2500);
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const inputClass = "w-full pl-11 pr-4 py-3.5 bg-slate-900/60 border border-slate-800 rounded-2xl text-sm text-gray-200 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 transition-all placeholder-gray-700";

  return (
    <div
      className="min-h-screen flex items-center justify-center py-12 px-4"
      style={{ background: '#07050f', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}
    >
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}>
              <ShieldAlert size={20} className="text-white" />
            </div>
            <div className="text-left">
              <p className="text-white font-black text-lg leading-none">TouristSafe</p>
              <p className="text-purple-400 text-[10px] font-bold uppercase tracking-widest">Admin Registration</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur border border-slate-800 rounded-3xl p-8 shadow-2xl">
          {success ? (
            <div className="text-center py-10">
              <div className="w-16 h-16 bg-purple-900/30 border border-purple-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-purple-400" size={32} />
              </div>
              <p className="text-white font-black text-lg">Account Created</p>
              <p className="text-gray-500 text-sm mt-2">Redirecting to sign in...</p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h2 className="text-2xl font-black text-white">Create Admin Account</h2>
                <p className="text-gray-600 text-sm mt-1">Requires approval from a super-admin after registration</p>
              </div>

              {error && (
                <div className="mb-5 flex items-center gap-3 bg-red-950/40 border border-red-900 text-red-400 p-4 rounded-2xl text-sm">
                  <AlertCircle size={16} className="shrink-0" /> {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {[{ name: 'first_name', label: 'First Name', ph: 'Admin' }, { name: 'last_name', label: 'Last Name', ph: 'User' }].map(f => (
                    <div key={f.name}>
                      <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-2">{f.label}</label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700" size={14} />
                        <input name={f.name} required onChange={handleChange} placeholder={f.ph} className={inputClass} />
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-2">Admin Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700" size={14} />
                    <input name="email" type="email" required onChange={handleChange} placeholder="admin@touristsafe.gov" className={inputClass} />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700" size={14} />
                    <input
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      onChange={handleChange}
                      placeholder="Min. 8 characters"
                      className="w-full pl-11 pr-12 py-3.5 bg-slate-900/60 border border-slate-800 rounded-2xl text-sm text-gray-200 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 transition-all placeholder-gray-700"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-700 hover:text-gray-400">
                      {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-2">Date of Birth</label>
                    <input name="dob" type="date" required onChange={handleChange} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-2">Country Code</label>
                    <input name="country_code" required onChange={handleChange} placeholder="IN, US…" className={inputClass} maxLength={3} />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-2xl font-black text-white flex items-center justify-center gap-2 text-sm transition-all disabled:opacity-50 mt-2"
                  style={{ background: loading ? '#5b21b6' : 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}
                >
                  {loading ? <><Loader2 size={16} className="animate-spin" /> Creating...</> : <><Settings size={16} /> Create Admin Account</>}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-slate-800 text-center">
                <p className="text-xs text-gray-700">
                  Already have access?{' '}
                  <Link to="/login" className="text-purple-400 hover:text-purple-300 font-bold">Sign In</Link>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Register;