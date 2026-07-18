import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import {
  UserPlus, Shield, Monitor, User, Globe, Calendar,
  FileText, ArrowLeft, Mail, Lock, Loader2,
  CheckCircle, AlertCircle, Eye, EyeOff
} from 'lucide-react';

const ROLES = [
  { id: 'user', label: 'Tourist', icon: <User size={18} />, color: 'text-blue-400', border: 'border-blue-500', bg: 'bg-blue-500/10', desc: 'Can book trips, use SOS, track location' },
  { id: 'security', label: 'Security', icon: <Shield size={18} />, color: 'text-red-400', border: 'border-red-500', bg: 'bg-red-500/10', desc: 'Can manage checkpoints, respond to SOS' },
  { id: 'monitor', label: 'Monitor', icon: <Monitor size={18} />, color: 'text-purple-400', border: 'border-purple-500', bg: 'bg-purple-500/10', desc: 'Live tracking, analytics, KYC review' },
];

const AddPersonnel = () => {
  const [formData, setFormData] = useState({
    email: '', password: 'TemporaryPassword123!',
    first_name: '', last_name: '', dob: '', country_code: '', role: 'user', document_url: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/auth/register', formData);
      setSuccess(true);
      setTimeout(() => navigate('/'), 2000);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to add personnel.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const inputClass = "w-full pl-11 pr-4 py-3.5 bg-slate-900/60 border border-slate-700 rounded-2xl text-sm text-slate-200 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 transition-all placeholder-slate-600";

  return (
    <div className="min-h-screen pb-20" style={{ background: '#07050f', fontFamily: "'Inter', sans-serif" }}>
      <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #7c3aed, #4f46e5)' }} />

      <div className="max-w-2xl mx-auto px-6 pt-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/')}
            className="w-10 h-10 rounded-xl border border-slate-800 flex items-center justify-center hover:bg-slate-800/50 transition-colors"
            style={{ background: '#0f0b1a' }}
          >
            <ArrowLeft size={18} className="text-slate-400" />
          </button>
          <div>
            <h1 className="text-2xl font-black text-white">Register Personnel</h1>
            <p className="text-slate-500 text-sm mt-0.5">Create a new system account and assign a role</p>
          </div>
        </div>

        {success && (
          <div className="mb-6 flex items-center gap-3 bg-green-950/40 border border-green-800 text-green-400 p-4 rounded-2xl text-sm">
            <CheckCircle size={16} /> Personnel added successfully! Redirecting...
          </div>
        )}
        {error && (
          <div className="mb-6 flex items-center gap-3 bg-red-950/40 border border-red-900 text-red-400 p-4 rounded-2xl text-sm">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <div className="rounded-2xl p-6 border border-slate-800 space-y-6" style={{ background: '#0f0b1a' }}>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selector */}
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Assign Role</label>
              <div className="grid grid-cols-3 gap-3">
                {ROLES.map(role => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, role: role.id })}
                    className={`p-4 rounded-2xl border-2 text-center transition-all ${
                      formData.role === role.id
                        ? `${role.border} ${role.bg}`
                        : 'border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className={`flex justify-center mb-2 ${formData.role === role.id ? role.color : 'text-slate-600'}`}>
                      {role.icon}
                    </div>
                    <p className={`text-xs font-black uppercase tracking-wider ${formData.role === role.id ? role.color : 'text-slate-500'}`}>
                      {role.label}
                    </p>
                    <p className="text-[10px] text-slate-600 mt-1 leading-tight">{role.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Name */}
            <div className="grid grid-cols-2 gap-4">
              {[{ name: 'first_name', label: 'First Name', ph: 'Aarav' }, { name: 'last_name', label: 'Last Name', ph: 'Sharma' }].map(f => (
                <div key={f.name}>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">{f.label}</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={14} />
                    <input name={f.name} required onChange={handleChange} placeholder={f.ph} className={inputClass} />
                  </div>
                </div>
              ))}
            </div>

            {/* Email */}
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={14} />
                <input name="email" type="email" required onChange={handleChange} placeholder="personnel@org.gov" className={inputClass} />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Temporary Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={14} />
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-11 pr-12 py-3.5 bg-slate-900/60 border border-slate-700 rounded-2xl text-sm text-slate-200 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 transition-all"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400">
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              <p className="text-[10px] text-slate-600 mt-1 ml-1">Personnel should reset this on first login</p>
            </div>

            {/* DOB + Country */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Date of Birth</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={14} />
                  <input name="dob" type="date" required onChange={handleChange} className={inputClass} />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Country Code</label>
                <div className="relative">
                  <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={14} />
                  <input name="country_code" required onChange={handleChange} placeholder="IN" maxLength={3} className={inputClass} />
                </div>
              </div>
            </div>

            {/* KYC URL for tourist */}
            {formData.role === 'user' && (
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1">
                  <FileText size={12} /> KYC Document URL (optional)
                </label>
                <div className="relative">
                  <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={14} />
                  <input
                    name="document_url"
                    onChange={handleChange}
                    placeholder="https://storage.example.com/id-scan.jpg"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl font-black text-white flex items-center justify-center gap-2 text-sm transition-all disabled:opacity-50"
              style={{ background: loading ? '#5b21b6' : 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}
            >
              {loading
                ? <><Loader2 size={18} className="animate-spin" /> Processing...</>
                : <><UserPlus size={18} /> Confirm &amp; Add {formData.role === 'user' ? 'Tourist' : formData.role === 'security' ? 'Security Officer' : 'Monitor'}</>
              }
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddPersonnel;