import React, { useState, useEffect } from 'react';
import api from '../api';
import { 
  Users, Search, Filter, ShieldAlert, ShieldCheck, 
  Ban, RotateCcw, AlertTriangle, List, X, Loader2,
  Clock, CheckCircle, XCircle, Fingerprint
} from 'lucide-react';

const UserControl = () => {
  const [users, setUsers] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionType, setActionType] = useState(null); // 'Block', 'Suspend', 'Active', 'Under Review'
  const [actionReason, setActionReason] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  // Tabs
  const [activeTab, setActiveTab] = useState('users'); // 'users', 'logs'

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [usersRes, logsRes] = await Promise.all([
        api.get('/admin/users'),
        api.get('/admin/audit-logs')
      ]);
      setUsers(usersRes.data);
      setAuditLogs(logsRes.data);
    } catch (error) {
      console.error('Error fetching User Control data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Active':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 flex items-center gap-1 w-max"><CheckCircle size={12}/> Active</span>;
      case 'Blocked':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700 flex items-center gap-1 w-max"><Ban size={12}/> Blocked</span>;
      case 'Suspended':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700 flex items-center gap-1 w-max"><AlertTriangle size={12}/> Suspended</span>;
      case 'Under Review':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700 flex items-center gap-1 w-max"><Clock size={12}/> Review</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700 w-max">{status || 'Unknown'}</span>;
    }
  };

  const handleActionClick = (user, action) => {
    setSelectedUser(user);
    setActionType(action);
    setActionReason('');
    setIsModalOpen(true);
  };

  const confirmAction = async () => {
    if (!selectedUser || !actionType) return;
    
    setActionLoading(true);
    try {
      await api.patch(`/admin/users/${selectedUser.id}/status?status=${actionType}&reason=${encodeURIComponent(actionReason)}`);
      setIsModalOpen(false);
      fetchData(); // Refresh both users and audit logs
    } catch (error) {
      console.error('Failed to update user status:', error);
      alert('Failed to update user status. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      (user.first_name?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
      (user.last_name?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
      (user.email?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
      (user.tourist_id?.toLowerCase() || '').includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || user.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen pb-20" style={{ background: '#07050f', fontFamily: "'Inter', sans-serif" }}>
      <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #ef4444, #7c3aed)' }} />
      
      <div className="max-w-7xl mx-auto px-6 pt-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <p className="text-red-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Internal Security</p>
            <h1 className="text-4xl font-black text-white flex items-center gap-4">
              Control Center
            </h1>
          </div>
          
          <div className="flex bg-slate-900/50 rounded-2xl border border-slate-800 p-1.5 backdrop-blur-sm">
            <button 
              onClick={() => setActiveTab('users')}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'users' ? 'bg-gradient-to-r from-red-600 to-purple-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <Users size={16} /> Directory
            </button>
            <button 
              onClick={() => setActiveTab('logs')}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'logs' ? 'bg-gradient-to-r from-red-600 to-purple-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <List size={16} /> Audit Logs
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center h-96 bg-slate-900/20 rounded-[2.5rem] border border-slate-800 border-dashed">
            <Loader2 className="animate-spin text-purple-500 mb-4" size={48} />
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Synchronizing Security Data...</p>
          </div>
        ) : activeTab === 'users' ? (
          <div className="bg-slate-900/40 rounded-[2.5rem] border border-slate-800 overflow-hidden backdrop-blur-sm shadow-2xl">
            {/* Controls Header */}
            <div className="p-8 border-b border-slate-800/50 bg-slate-900/20 flex flex-col md:flex-row gap-6 justify-between items-center">
              <div className="relative w-full md:w-1/2 group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-purple-500 transition-colors" size={20} />
                <input 
                  type="text" 
                  placeholder="Search by name, email, or tourist identifier..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-14 pr-6 py-4 bg-slate-950/60 border border-slate-800 rounded-[1.25rem] text-sm text-slate-200 focus:outline-none focus:border-purple-500 transition-all placeholder-slate-700 font-medium"
                />
              </div>
              <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="flex items-center gap-3 px-6 py-4 bg-slate-950/60 border border-slate-800 rounded-[1.25rem]">
                  <Filter className="text-slate-600" size={18} />
                  <select 
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-transparent focus:outline-none font-bold text-[10px] uppercase tracking-[0.15em] text-slate-400 w-full"
                  >
                    <option value="All">All Clearance Levels</option>
                    <option value="Active">Status: Active</option>
                    <option value="Suspended">Status: Suspended</option>
                    <option value="Blocked">Status: Blocked</option>
                    <option value="Under Review">Status: Under Review</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Users Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] uppercase tracking-[0.2em] text-slate-600 border-b border-slate-800/50">
                    <th className="px-8 py-6">Subject Identity</th>
                    <th className="px-8 py-6">System ID & Role</th>
                    <th className="px-8 py-6 text-center">Operational Status</th>
                    <th className="px-8 py-6 text-right">Security Directives</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map(user => (
                      <tr key={user.id} className="hover:bg-slate-800/20 transition-colors group">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 flex items-center justify-center text-slate-400 font-black shadow-lg shadow-black/40 group-hover:from-purple-900 group-hover:to-indigo-900 group-hover:text-white transition-all">
                              {(user.first_name?.[0] || user.email[0]).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-black text-slate-100 text-base">{user.first_name} {user.last_name}</p>
                              <p className="text-xs text-slate-500 font-medium">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="bg-slate-950/40 border border-slate-800/60 px-3 py-1.5 rounded-xl inline-flex items-center gap-2 mb-2 group-hover:border-purple-500/30 transition-all">
                            <Fingerprint size={12} className="text-slate-500" />
                            <span className="font-mono text-[11px] font-bold text-slate-400">{user.tourist_id || 'NOT_ASSIGNED'}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[9px] font-black text-purple-500 uppercase tracking-widest bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">{user.role}</span>
                            {user.document_type && (
                              <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest bg-slate-800/50 px-2 py-0.5 rounded border border-slate-700">{user.document_type}</span>
                            )}
                          </div>
                        </td>
                        <td className="px-8 py-6 text-center">
                          <div className="flex justify-center">
                            {getStatusBadge(user.status || 'Active')}
                          </div>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                            {(user.status === 'Active' || !user.status) ? (
                              <>
                                <button 
                                  onClick={() => handleActionClick(user, 'Suspended')}
                                  className="w-10 h-10 flex items-center justify-center bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500 hover:text-black rounded-xl transition-all shadow-lg"
                                  title="Suspend Access"
                                >
                                  <AlertTriangle size={18}/>
                                </button>
                                <button 
                                  onClick={() => handleActionClick(user, 'Blocked')}
                                  className="w-10 h-10 flex items-center justify-center bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all shadow-lg"
                                  title="Block Account"
                                >
                                  <Ban size={18}/>
                                </button>
                              </>
                            ) : (
                              <button 
                                onClick={() => handleActionClick(user, 'Active')}
                                className="px-6 py-2 bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white rounded-xl font-black text-[10px] uppercase tracking-widest transition-all shadow-lg"
                              >
                                Restore Clearance
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="px-8 py-24 text-center">
                        <div className="flex flex-col items-center justify-center">
                          <div className="w-20 h-20 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-700 mb-6">
                            <Search size={40} />
                          </div>
                          <p className="text-xl font-black text-white mb-2">No Subject Found</p>
                          <p className="text-slate-600 text-sm font-medium">Verify your search filters or identifier accuracy.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-slate-900/40 rounded-[2.5rem] border border-slate-800 overflow-hidden backdrop-blur-sm shadow-2xl">
            <div className="px-8 py-6 border-b border-slate-800 bg-slate-900/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-500">
                  <List size={18} />
                </div>
                <h2 className="text-white font-black text-sm uppercase tracking-widest">Global Audit Log</h2>
              </div>
              <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                Security Chain Record
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] uppercase tracking-[0.2em] text-slate-600 border-b border-slate-800/50">
                    <th className="px-8 py-5">Sequence Timestamp</th>
                    <th className="px-8 py-5">Originator (Admin)</th>
                    <th className="px-8 py-5">Operational Directive</th>
                    <th className="px-8 py-5">Target Subject</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {auditLogs.length > 0 ? (
                    auditLogs.map(log => (
                      <tr key={log.id} className="hover:bg-slate-800/20 transition-colors group">
                        <td className="px-8 py-6">
                           <div className="flex items-center gap-3 text-slate-400 group-hover:text-purple-400 transition-colors">
                              <Clock size={14} className="text-slate-600" />
                              <span className="text-xs font-bold uppercase tracking-wider">{new Date(log.timestamp).toLocaleString()}</span>
                           </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="bg-slate-950/60 text-slate-300 border border-slate-800 px-3 py-1.5 rounded-xl font-mono text-[10px] font-bold">
                            AUTH_TOKEN :: {log.admin_id}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <p className="text-sm font-bold text-slate-100">{log.action}</p>
                        </td>
                        <td className="px-8 py-6">
                          {log.target_id ? (
                            <div className="flex items-center gap-2 text-blue-400 font-mono text-xs font-black">
                               <ShieldAlert size={12} />
                               ID_REF_{log.target_id}
                            </div>
                          ) : (
                            <span className="text-slate-600 italic text-[10px] uppercase tracking-widest font-black">Core_System</span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="px-8 py-20 text-center text-slate-600 italic font-medium">No secure audit records found in database.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Confirmation Modal */}
        {isModalOpen && selectedUser && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
            <div className="bg-[#0f0b1a] border border-slate-800 rounded-[2.5rem] max-w-lg w-full shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden">
              <div className={`p-10 border-b border-slate-800/50 ${actionType === 'Active' ? 'bg-green-500/5' : 'bg-red-500/5'}`}>
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-6">
                    <div className={`w-16 h-16 rounded-[1.25rem] flex items-center justify-center shadow-2xl ${actionType === 'Active' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                      {actionType === 'Active' ? <ShieldCheck size={32} /> : <ShieldAlert size={32} />}
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-white tracking-tight">Access Authorization</h3>
                      <p className={`text-[10px] font-black uppercase tracking-[0.2em] mt-1 ${actionType === 'Active' ? 'text-green-500' : 'text-red-500'}`}>
                        {actionType === 'Active' ? 'Full Clearance Restored' : `Security Directive: ${actionType}`}
                      </p>
                    </div>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 text-slate-500 hover:text-white transition-all flex items-center justify-center">
                    <X size={20} />
                  </button>
                </div>
              </div>
              
              <div className="p-10">
                <div className="mb-8 bg-slate-950/60 rounded-2xl p-6 border border-slate-800/50">
                  <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">Subject Information</p>
                  <p className="text-lg font-black text-white">{selectedUser.first_name} {selectedUser.last_name}</p>
                  <p className="text-xs text-slate-500 font-mono mt-1">{selectedUser.email}</p>
                </div>

                <div className="mb-2">
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3 ml-1">Directive Rationale (Required)</label>
                  <textarea 
                    value={actionReason}
                    onChange={(e) => setActionReason(e.target.value)}
                    placeholder="Provide detailed security justification for this clearance change..."
                    className="w-full p-5 bg-slate-950/60 rounded-2xl border border-slate-800 text-slate-200 focus:outline-none focus:border-purple-500 resize-none h-32 text-sm transition-all placeholder-slate-800"
                  />
                </div>
              </div>

              <div className="p-8 bg-slate-900/20 border-t border-slate-800/50 flex justify-end gap-4">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  disabled={actionLoading}
                  className="px-8 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest text-slate-500 hover:text-white transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmAction}
                  disabled={actionLoading || actionReason.trim() === ''}
                  className={`px-8 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest text-white flex items-center gap-3 transition-all ${
                    actionLoading || actionReason.trim() === '' 
                      ? 'bg-slate-800 text-slate-600 cursor-not-allowed' 
                      : actionType === 'Active' 
                        ? 'bg-gradient-to-r from-green-600 to-emerald-600 shadow-lg shadow-green-500/20' 
                        : 'bg-gradient-to-r from-red-600 to-rose-600 shadow-lg shadow-red-500/20'
                  }`}
                >
                  {actionLoading ? <Loader2 size={16} className="animate-spin" /> : null}
                  Authorize Status Change
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserControl;
