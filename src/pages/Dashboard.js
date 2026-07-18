import React, { useState, useEffect } from 'react';
import api from '../api';
import { CheckCircle, XCircle, Shield, Monitor, User, ShieldAlert, Users, Fingerprint, Eye, X } from 'lucide-react';

const Dashboard = () => {
  const [pendingKYC, setPendingKYC] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [stats, setStats] = useState({});
  const [isAuthorized, setIsAuthorized] = useState(true);
  const [activeTab, setActiveTab] = useState('kyc'); // 'kyc' or 'staff'
  const [previewDoc, setPreviewDoc] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, kycRes, usersRes] = await Promise.all([
        api.get('/admin/dashboard'),
        api.get('/admin/kyc/pending'),
        api.get('/admin/users')
      ]);
      setStats(statsRes.data);
      setPendingKYC(kycRes.data);
      setAllUsers(usersRes.data);
      setIsAuthorized(true);
    } catch (err) {
      if (err.response?.status === 403) {
        setIsAuthorized(false);
      }
      console.error("Dashboard Fetch Error:", err);
    }
  };

  const handleVerify = async (userId, status) => {
    try {
      // Note: Passing verified as a query parameter to match typical FastAPI simple param behavior
      await api.patch(`/admin/users/${userId}/verify?verified=${status}`);
      fetchData();
    } catch (err) {
      alert("Verification update failed");
    }
  };

  const handleAssignRole = async (userId, role) => {
    try {
      await api.patch(`/admin/users/${userId}/assign-role?role=${role}`);
      alert(`User assigned to ${role} team`);
      fetchData(); // Refresh UI to show updated roles
    } catch (err) {
      alert("Role assignment failed");
    }
  };

  const getRoleBadge = (role) => {
    const styles = {
      admin: "bg-purple-100 text-purple-700",
      security: "bg-red-100 text-red-700",
      monitor: "bg-blue-100 text-blue-700",
      user: "bg-gray-100 text-gray-700"
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${styles[role] || styles.user}`}>
        {role}
      </span>
    );
  };

  if (!isAuthorized) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-[#07050f] p-6 text-center" style={{ fontFamily: "'Inter', sans-serif" }}>
        <div className="w-20 h-20 rounded-2xl bg-red-500/10 flex items-center justify-center mb-6">
          <ShieldAlert size={40} className="text-red-500" />
        </div>
        <h1 className="text-3xl font-black text-white mb-2 tracking-tight">Access Denied</h1>
        <p className="text-slate-500 max-w-md text-sm leading-relaxed">
          Your account is not authorized to access the Verifier Authority Panel.
          Please ensure you are logged in with an account assigned the <strong className="text-red-400">admin</strong> role.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20" style={{ background: '#07050f', fontFamily: "'Inter', sans-serif" }}>
      <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #7c3aed, #4f46e5)' }} />

      <div className="max-w-7xl mx-auto px-6 pt-10">
        <div className="flex justify-between items-end mb-10">
          <div>
            <p className="text-purple-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Central Operations</p>
            <h1 className="text-4xl font-black text-white flex items-center gap-4">
              Super User Center
            </h1>
          </div>
          <div className="flex gap-2">
            <div className="bg-slate-900/50 border border-slate-800 px-4 py-2 rounded-xl flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">System Online</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { label: 'Total Tourists', value: stats.total_users || 0, icon: <Users size={24} />, color: 'from-blue-600 to-indigo-600' },
            { label: 'Active SOS Alerts', value: stats.active_alerts || 0, icon: <ShieldAlert size={24} />, color: 'from-red-600 to-rose-600', textColor: 'text-red-400' },
            { label: 'KYC Pending', value: pendingKYC.length, icon: <Fingerprint size={24} />, color: 'from-purple-600 to-fuchsia-600' }
          ].map((stat, i) => (
            <div key={i} className="relative group overflow-hidden bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] transition-all hover:border-slate-700">
              <div className="relative z-10">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-6 shadow-lg`}>
                  {stat.icon}
                </div>
                <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest mb-1">{stat.label}</p>
                <p className={`text-5xl font-black text-white ${stat.textColor || ''}`}>{stat.value}</p>
              </div>
              <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 blur-2xl transition-all`} />
            </div>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-3 mb-8 bg-slate-900/40 p-1.5 rounded-2xl border border-slate-800 w-max">
          <button
            onClick={() => setActiveTab('kyc')}
            className={`px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'kyc' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            Tourist Verification
          </button>
          <button
            onClick={() => setActiveTab('staff')}
            className={`px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'staff' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
          >
            Staff Authority
          </button>
        </div>

        <div className="bg-slate-900/40 rounded-[2.5rem] border border-slate-800 overflow-hidden backdrop-blur-sm">
          <div className="px-8 py-6 border-b border-slate-800 bg-slate-900/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-purple-400">
                {activeTab === 'kyc' ? <Fingerprint size={18} /> : <Users size={18} />}
              </div>
              <h2 className="text-white font-black text-sm uppercase tracking-widest">
                {activeTab === 'kyc' ? 'Pending KYC Approvals' : 'Authority & Team Management'}
              </h2>
            </div>
            <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
              Showing {activeTab === 'kyc' ? pendingKYC.length : allUsers.length} Entries
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] uppercase tracking-[0.2em] text-slate-600 border-b border-slate-800/50">
                  <th className="px-8 py-5">Full Name & Contact</th>
                  {activeTab === 'kyc' ? (
                    <>
                      <th className="px-8 py-5">ID Proofs</th>
                      <th className="px-8 py-5 text-right">Verification Logic</th>
                    </>
                  ) : (
                    <>
                      <th className="px-8 py-5 text-center">Designation</th>
                      <th className="px-8 py-5 text-right">Assign Authority</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {activeTab === 'kyc' ? (
                  pendingKYC.map(user => (
                    <tr key={user.id} className="hover:bg-slate-800/20 transition-colors group">
                      <td className="px-8 py-6">
                        <p className="font-black text-slate-100 group-hover:text-purple-400 transition-colors">{user.first_name} {user.last_name}</p>
                        <p className="text-xs text-slate-500 font-medium">{user.email}</p>
                      </td>
                      <td className="px-8 py-6">
                        <button
                          onClick={() => setPreviewDoc(user.document_url)}
                          className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-400 font-bold text-xs hover:text-white hover:border-purple-500 transition-all flex items-center gap-2"
                        >
                          <Eye size={14} /> View Passport / ID
                        </button>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleVerify(user.id, true)}
                            className="px-5 py-2.5 bg-green-500/10 text-green-500 border border-green-500/20 rounded-xl hover:bg-green-500 hover:text-white font-black text-[10px] uppercase tracking-widest transition-all"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleVerify(user.id, false)}
                            className="px-5 py-2.5 bg-red-500/10 text-red-500 border border-red-500/20 rounded-xl hover:bg-red-500 hover:text-white font-black text-[10px] uppercase tracking-widest transition-all"
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  allUsers.map(user => (
                    <tr key={user.id} className="hover:bg-slate-800/20 transition-colors group">
                      <td className="px-8 py-6">
                        <p className="font-black text-slate-100 group-hover:text-purple-400 transition-colors">{user.first_name} {user.last_name}</p>
                        <p className="text-xs text-slate-500 font-medium">{user.email}</p>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <div className="flex justify-center">
                          {getRoleBadge(user.role)}
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex justify-end gap-1">
                          {[
                            { id: 'security', label: 'Sec', color: 'hover:bg-red-500', icon: <Shield size={12} /> },
                            { id: 'monitor', label: 'Mon', color: 'hover:bg-blue-500', icon: <Monitor size={12} /> },
                            { id: 'admin', label: 'Adm', color: 'hover:bg-purple-500', icon: <User size={12} /> },
                            { id: 'user', label: 'Res', color: 'hover:bg-slate-600', icon: <X size={12} /> }
                          ].map(btn => (
                            <button
                              key={btn.id}
                              title={`Assign ${btn.id}`}
                              onClick={() => handleAssignRole(user.id, btn.id)}
                              className={`p-2.5 bg-slate-800 text-slate-500 rounded-lg ${btn.color} hover:text-white transition-all`}
                            >
                              {btn.icon}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            {(activeTab === 'kyc' ? pendingKYC.length : allUsers.length) === 0 && (
              <div className="p-20 text-center">
                <div className="w-16 h-16 rounded-2xl bg-slate-800 mx-auto flex items-center justify-center text-slate-600 mb-4">
                  <Fingerprint size={32} />
                </div>
                <p className="text-slate-500 italic font-medium">No records found in this category.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Document Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[60] flex items-center justify-center p-6">
          <div className="relative bg-[#0f0b1a] rounded-[2.5rem] border border-slate-800 max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
              <div>
                <h3 className="font-black text-white text-lg tracking-tight">Security Document Audit</h3>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Manual Verification Required</p>
              </div>
              <button onClick={() => setPreviewDoc(null)} className="w-10 h-10 bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-500 rounded-xl flex items-center justify-center transition-all">
                <X size={24} />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-8 flex justify-center items-start bg-black/20">
              <img src={previewDoc} alt="Document Preview" className="max-w-full h-auto shadow-2xl rounded-2xl border border-slate-800" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
