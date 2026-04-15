import { Link } from 'react-router-dom';

export default function AdminTopNav() {
  return (
    <header className="fixed top-0 right-0 left-64 h-16 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md flex items-center justify-between px-8 w-auto font-manrope text-sm shadow-sm dark:shadow-none transition-colors duration-300">
      <div className="flex items-center bg-surface-container-highest/50 dark:bg-slate-900/50 px-4 py-2 rounded-full min-w-[320px] group focus-within:ring-2 focus-within:ring-primary/20 transition-all">
        <span className="material-symbols-outlined text-on-surface-variant text-lg">search</span>
        <input 
          className="bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-on-surface-variant/60 w-full py-0 text-sm ml-2" 
          placeholder="Search curated records..." 
          type="text"
        />
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
          <button className="material-symbols-outlined hover:text-primary transition-colors" title="Notifications">notifications</button>
          <button className="material-symbols-outlined hover:text-primary transition-colors" title="Help">help_outline</button>
        </div>
        <div className="h-8 w-[1px] bg-outline-variant/30"></div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="font-bold text-[#1A365D] dark:text-blue-100 uppercase tracking-tighter text-xs">ScholrX Admin</div>
            <div className="text-[10px] text-on-surface-variant font-medium">Academic Authority</div>
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container ring-1 ring-primary/10">
            <img 
              alt="Admin Avatar" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqneh1VT2QXIYpPIdmKj3l7GIgbc7pYLCSgO0UaRCcaeXJe3SoVS6vZQQyvH_y-8OomZRfSjDAfH20wDn6MRpLAhYFY21uymNoHARCpAJTS6UlZ4q_52eXJWyd6WZv8n1CbrqJprLKbLl9JH3teW2cG8iigSg1vvDlKkEpaScZsCY8A6K5HO6XGNK1qFrc_iz7BOBA0G4Fv5RmKUWkUAlPo_zHf_U4-us_1zTLH2QbkpZgYulF72WW3tGxISAgybUMptSdDDQTNoM" 
            />
          </div>
          <Link to="/login" className="text-error text-xs font-bold hover:underline transition-colors ml-2 uppercase tracking-widest">Logout</Link>
        </div>
      </div>
    </header>
  );
}
