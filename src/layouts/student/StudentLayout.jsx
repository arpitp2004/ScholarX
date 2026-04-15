import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { Link } from 'react-router-dom';

export default function StudentLayout() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('scholrx-theme') || 'light';
  });

  // Apply theme to document and persist to localStorage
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

  return (
    <div className="bg-surface text-on-surface min-h-screen flex">
      <Sidebar />
      <div className="flex-1 ml-72 min-h-screen flex flex-col">
        {/* Top Bar */}
        <header className="h-20 flex justify-between items-center px-12 sticky top-0 bg-surface/90 backdrop-blur-xl z-30">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-2xl font-extrabold text-scholrx-navy tracking-tighter">
              ScholrX
            </Link>
            <div className="h-4 w-[1px] bg-outline-variant/30 mx-2" />
          </div>
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-outline text-sm">search</span>
              </div>
              <input
                className="pl-10 pr-4 py-2 bg-surface-container-highest/50 border-none focus:ring-2 focus:ring-primary/20 rounded-full text-sm w-64"
                placeholder="Search records..."
                type="text"
              />
            </div>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
              <img
                className="w-full h-full object-cover"
                alt="User profile"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfgygeTnQNu7pYZrekrSkVBPHCNTdZnk7Q3KcPL1XNLPMkNeo3FWCU8vjRGgpkJD_tRSB7UGe-4pE4ntPZg8jk9vnbDkoq9GTxtZwlcoIZhx-0LS5Q8XQtWTXjoureZCqXZvexz13Rhdagr75Q6P7C8DVWoD6JMJkErJohWQhhidyb3bwdoBn4Hwp25BhHAQzWxlPhFjApopgeNIECPZroZAbZQnBiIvKifiUry2hDo_hnoqAv2edPA652rKA6SVf-H7SZJvu00s0"
              />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1">
          <Outlet context={{ theme, setTheme }} />
        </main>

        {/* Footer */}
        <footer className="mt-auto p-12 bg-surface-container-low border-t border-outline-variant/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center text-on-primary font-bold">SX</span>
              <span className="font-bold text-primary-dim tracking-tight">ScholrX Intelligence Platform</span>
            </div>
            <div className="flex gap-8 text-sm font-semibold text-on-surface-variant">
              <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
              <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
              <a className="hover:text-primary transition-colors" href="#">Contact Registrar</a>
            </div>
            <p className="text-xs text-outline font-medium">© 2024 ScholrX Academy Inc. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
