import { Link, useLocation } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const navItems = [
  { path: '/student/dashboard', icon: 'dashboard', label: 'Academic Overview' },
  { path: '/student/spi', icon: 'insights', label: 'SPI Analytics' },
  { path: '/student/upload', icon: 'folder_shared', label: 'Records Vault' },
  { path: '/student/forum', icon: 'forum', label: 'Discussion' },
  { path: '/student/settings', icon: 'settings', label: 'Settings' },
];

export default function Sidebar() {
  const location = useLocation();
  const { user, logout } = useUser();

  return (
    <aside className="h-screen w-72 fixed left-0 top-0 overflow-y-auto bg-slate-100 flex flex-col py-8 px-6 space-y-2 z-40">
      <div className="mb-10 px-4">
        <Link to="/" className="text-xl font-bold text-scholrx-navy tracking-tighter block">
          ScholrX Portal
        </Link>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mt-1">Academic Curator v2.0</p>
        {user && (
          <div className="mt-4 flex items-center gap-3 bg-white/50 p-3 rounded-xl border border-slate-200/50">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold text-on-primary">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="truncate">
              <p className="text-xs font-bold text-scholrx-navy truncate">{user.name}</p>
              <p className="text-[10px] text-slate-400 font-medium">{user.role}</p>
            </div>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path + item.label}
              to={item.path}
              className={`px-4 py-3 flex items-center gap-3 font-headline text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? 'bg-blue-100 text-scholrx-navy rounded-lg'
                  : 'text-slate-600 hover:bg-slate-200/50 hover:translate-x-1'
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-4 pt-6 border-t border-slate-200">
        <Link
          to="#"
          onClick={(e) => e.preventDefault()}
          className="w-full bg-linear-to-br from-primary to-primary-dim text-on-primary py-3 rounded-xl font-bold text-sm shadow-sm active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined text-sm">download</span>
          student report
        </Link>
        <div className="space-y-1">
          <a className="text-slate-600 px-4 py-2 flex items-center gap-3 text-sm font-semibold hover:bg-slate-200/50 rounded-lg" href="#">
            <span className="material-symbols-outlined">help</span> Support
          </a>
          <Link 
            to="/login" 
            onClick={logout}
            className="text-error px-4 py-2 flex items-center gap-3 text-sm font-semibold hover:bg-red-50 rounded-lg"
          >
            <span className="material-symbols-outlined">logout</span> Sign Out
          </Link>
        </div>
      </div>
    </aside>
  );
}
