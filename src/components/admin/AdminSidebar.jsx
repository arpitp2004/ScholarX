import { NavLink } from 'react-router-dom';

export default function AdminSidebar() {
  const navItems = [
    { name: 'Dashboard', icon: 'dashboard', path: '/admin/dashboard' },
    { name: 'Verification', icon: 'verified_user', path: '/admin/verification' },
    { name: 'Records', icon: 'inventory', path: '/admin/records' },
    { name: 'Users', icon: 'group', path: '/admin/users' },
    { name: 'Analytics', icon: 'analytics', path: '/admin/analytics' },
    { name: 'Discussion', icon: 'forum', path: '/admin/discussion' },
    { name: 'Settings', icon: 'settings', path: '/admin/settings' },
  ];

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 bg-slate-100 dark:bg-slate-900 flex flex-col py-6 font-manrope text-sm font-medium tracking-tight z-50">
      <div className="px-6 mb-10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-on-primary shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
        </div>
        <div>
          <div className="text-2xl font-bold text-[#1A365D] dark:text-blue-100 leading-tight">ScholrX</div>
          <div className="text-[10px] uppercase tracking-widest text-on-surface-variant opacity-70">Academic Curator</div>
        </div>
      </div>
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 mx-2 px-4 py-3 transition-all duration-200 rounded-full ${
                isActive
                  ? 'bg-blue-100 dark:bg-blue-900/40 text-[#1A365D] dark:text-blue-100 scale-98 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-[#1A365D] dark:hover:text-blue-100 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`
            }
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: item.isActive ? "'FILL' 1" : "'FILL' 0" }}>
              {item.icon}
            </span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
      <div className="px-4 mt-auto">
        <button className="w-full bg-gradient-to-br from-primary to-primary-dim text-on-primary py-3 px-4 rounded-full font-bold flex items-center justify-center gap-2 shadow-md hover:opacity-90 transition-opacity">
          <span className="material-symbols-outlined text-sm">add</span>
          New Record
        </button>
      </div>
    </aside>
  );
}
