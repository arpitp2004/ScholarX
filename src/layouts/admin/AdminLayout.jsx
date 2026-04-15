import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminTopNav from '../../components/admin/AdminTopNav';

export default function AdminLayout() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('scholrx-theme') || 'light';
  });

  // Apply theme to document and persist
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('scholrx-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <div className="bg-surface text-on-surface min-h-screen flex transition-colors duration-300">
      <AdminSidebar />
      <div className="flex-1 ml-64 min-h-screen flex flex-col">
        <AdminTopNav />
        <main className="flex-1 mt-16 overflow-y-auto">
          <Outlet context={{ theme, setTheme, toggleTheme }} />
        </main>
        
        {/* Admin Footer Meta */}
        <footer className="p-8 text-center text-on-surface-variant/40 text-[10px] uppercase tracking-[0.2em] font-bold border-t border-outline-variant/10">
          <p>ScholrX Admin Protocol v2.4.0 • System Status: Operational</p>
          <div className="flex justify-center gap-6 mt-3">
            <a className="hover:text-primary transition-colors" href="#">Documentation</a>
            <span className="opacity-20">•</span>
            <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <span className="opacity-20">•</span>
            <a className="hover:text-primary transition-colors" href="#">API Reference</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
