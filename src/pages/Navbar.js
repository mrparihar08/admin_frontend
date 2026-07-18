import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, UserCircle, LogOut, Gavel, UserPlus, ShieldAlert } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('admin_token'); // Monitor shares admin token logic
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 backdrop-blur-xl bg-slate-950/80" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group transition-all">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-600 to-indigo-600 shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform">
                <ShieldAlert className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-white font-black text-xl leading-none block">TouristSafe</span>
                <span className="text-purple-500 text-[10px] font-bold uppercase tracking-widest block mt-0.5">Admin Console</span>
              </div>
            </Link>
          </div>
          
          <div className="flex items-center gap-2">
            {[
              { to: "/", icon: <LayoutDashboard size={18} />, label: "Overview" },
              { to: "/add-personnel", icon: <UserPlus size={18} />, label: "Add Staff" },
              { to: "/user-control", icon: <ShieldAlert size={18} />, label: "Controls" },
              { to: "/profile", icon: <UserCircle size={18} />, label: "Profile" }
            ].map((link) => (
              <Link 
                key={link.to}
                to={link.to} 
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition-all font-bold text-xs"
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            ))}
            
            <div className="w-px h-6 bg-slate-800 mx-2" />
            
            <button 
              onClick={handleLogout} 
              className="p-2.5 rounded-xl text-slate-500 hover:text-red-500 hover:bg-red-500/10 transition-all"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;