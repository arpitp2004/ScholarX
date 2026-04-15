import { useOutletContext } from 'react-router-dom';

export default function AdminSettings() {
  const { theme, setTheme, toggleTheme } = useOutletContext();

  return (
    <div className="p-12 max-w-6xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-[#1A365D] dark:text-blue-100 mb-2">Platform Configuration</h1>
        <p className="text-on-surface-variant text-lg font-medium">Curate your administrative experience and system-wide preferences.</p>
      </header>

      <div className="grid grid-cols-12 gap-8 items-start">
        {/* Left Column: Core Identity & Security */}
        <div className="col-span-12 lg:col-span-7 space-y-8">
          {/* Profile Section */}
          <section className="bg-surface-container-lowest rounded-3xl p-10 shadow-sm border border-outline-variant/5">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold flex items-center gap-3">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
                Profile Identity
              </h2>
              <button className="text-primary font-bold text-sm hover:underline">Edit details</button>
            </div>
            <div className="flex items-center gap-10">
              <div className="relative group">
                <img 
                  className="w-36 h-36 rounded-3xl object-cover shadow-2xl group-hover:opacity-80 transition-all duration-300" 
                  alt="Admin Portrait"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0YF_ti_6GZNfv3gJepKVa2PWa6vhrjA8zI3TR_Ei_Mdbv0p0ZSfQzZ-wmc6fxImSY0KtXFBc9wFmgMPylx53_pYT-zkK6s-oNpqtTw5D6ygJ7E_rdaVNIqxik02aaC6Fn3OZICbTx5SYoOeW02P2-Sh0U-hptqO-r8PJ7GPlnJAjDoqBdHmWhYuxrGIcE1N6cyQ0iontAupM4IsWdcRLtxXVA3nmkYuq_jFXoVwBHqPcGupOy07U7gbc2a2WPmN-rAihA-wq6wpM" 
                />
                <button className="absolute -bottom-2 -right-2 bg-white dark:bg-slate-800 p-2.5 rounded-xl shadow-xl flex items-center justify-center text-primary border border-surface-container hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-sm font-bold">photo_camera</span>
                </button>
              </div>
              <div className="flex-1 space-y-6">
                <div>
                  <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    className="w-full bg-surface-container-low/50 dark:bg-slate-900/50 border-b-2 border-transparent focus:border-primary px-0 py-2 font-bold text-xl outline-none transition-all placeholder:text-outline/40" 
                    type="text" 
                    defaultValue="Dr. Aris Thorne" 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-2">Administrative Email</label>
                  <input 
                    className="w-full bg-surface-container-low/50 dark:bg-slate-900/50 border-b-2 border-transparent focus:border-primary px-0 py-2 font-bold text-xl outline-none transition-all placeholder:text-outline/40" 
                    type="email" 
                    defaultValue="a.thorne@scholrx.edu" 
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Security Section */}
          <section className="bg-surface-container-lowest rounded-3xl p-10 shadow-sm border border-outline-variant/5">
            <h2 className="text-xl font-bold flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>lock_open</span>
              Security & Access
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-6 bg-surface-container-low/50 dark:bg-slate-900/50 rounded-2xl">
                <div>
                  <div className="font-bold text-lg">Two-Factor Authentication</div>
                  <div className="text-sm text-on-surface-variant font-medium">Verify login attempts via your institutional device</div>
                </div>
                <button className="w-14 h-8 bg-primary rounded-full relative flex items-center px-1 transition-all">
                  <div className="w-6 h-6 bg-white rounded-full ml-auto shadow-sm"></div>
                </button>
              </div>
              <div className="flex items-center justify-between p-6 border-b border-outline-variant/10">
                <div>
                  <div className="font-bold text-lg">Password Management</div>
                  <div className="text-sm text-on-surface-variant font-medium">Last updated: 4 months ago</div>
                </div>
                <button className="bg-secondary-container text-on-secondary-container px-6 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:opacity-90 transition-opacity">Update</button>
              </div>
            </div>
          </section>

          {/* Admin Controls */}
          <section className="bg-surface-container-lowest rounded-3xl p-10 shadow-sm border border-outline-variant/5">
            <h2 className="text-xl font-bold flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>admin_panel_settings</span>
              System Curatorial Controls
            </h2>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Verification Tier</label>
                <select className="w-full bg-surface-container-low dark:bg-slate-900 border-none rounded-2xl p-4 font-bold text-sm focus:ring-2 focus:ring-primary/20">
                  <option>Strict (Manual Review)</option>
                  <option defaultValue="">Standard (AI + Audit)</option>
                  <option>Fluid (Auto-Approval)</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Record Visibility</label>
                <select className="w-full bg-surface-container-low dark:bg-slate-900 border-none rounded-2xl p-4 font-bold text-sm focus:ring-2 focus:ring-primary/20">
                  <option defaultValue="">Institutional Only</option>
                  <option>Public Research</option>
                  <option>Private Encrypted</option>
                </select>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Preferences & Actions */}
        <div className="col-span-12 lg:col-span-5 space-y-8">
          {/* Appearance Section */}
          <section className="bg-surface-container rounded-3xl p-10 shadow-inner">
            <h2 className="text-xl font-bold flex items-center gap-3 mb-8 text-[#1A365D] dark:text-blue-100">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>palette</span>
              Aesthetics
            </h2>
            <div className="space-y-10">
              <div>
                <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-6 px-1">Interface Mode</label>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setTheme('light')}
                    className={`p-6 rounded-2xl text-center transition-all duration-300 border-2 ${theme === 'light' ? 'bg-white border-primary shadow-xl scale-105' : 'bg-surface-container-highest/20 border-transparent text-on-surface-variant'}`}
                  >
                    <span className="material-symbols-outlined block mb-3 text-3xl" style={{ fontVariationSettings: theme === 'light' ? "'FILL' 1" : "'FILL' 0" }}>light_mode</span>
                    <span className="text-sm font-bold">Light Canvas</span>
                  </button>
                  <button 
                    onClick={() => setTheme('dark')}
                    className={`p-6 rounded-2xl text-center transition-all duration-300 border-2 ${theme === 'dark' ? 'bg-slate-900 border-primary shadow-xl scale-105 text-white' : 'bg-surface-container-highest/20 border-transparent text-on-surface-variant'}`}
                  >
                    <span className="material-symbols-outlined block mb-3 text-3xl" style={{ fontVariationSettings: theme === 'dark' ? "'FILL' 1" : "'FILL' 0" }}>dark_mode</span>
                    <span className="text-sm font-bold">Dark Void</span>
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-6 flex justify-between px-1">
                  Typography Scale
                  <span className="text-primary font-bold">16px</span>
                </label>
                <div className="h-2 bg-surface-dim dark:bg-slate-800 rounded-full relative">
                  <div className="absolute left-0 top-0 h-full w-[45%] bg-primary rounded-full shadow-[0_0_15px_rgba(69,95,136,0.4)]"></div>
                  <div className="absolute left-[45%] top-1/2 -translate-y-1/2 w-5 h-5 bg-white border-4 border-primary rounded-full shadow-xl cursor-pointer hover:scale-125 transition-transform"></div>
                </div>
                <div className="flex justify-between mt-4 text-[10px] font-black text-on-surface-variant/60 tracking-tighter">
                  <span>CONCISE</span>
                  <span>EDITORIAL</span>
                </div>
              </div>
            </div>
          </section>

          {/* Notifications Section */}
          <section className="bg-surface-container-lowest rounded-3xl p-10 shadow-sm border border-outline-variant/5">
            <h2 className="text-xl font-bold flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>notifications_active</span>
              Alert Preferences
            </h2>
            <div className="space-y-4">
              {[
                { label: 'New Record Submissions', active: true },
                { label: 'Weekly Analytics Digests', active: true },
                { label: 'User Dispute Notifications', active: false },
                { label: 'Security & Login Alerts', active: true },
              ].map((pref) => (
                <div key={pref.label} className="flex items-center justify-between py-3 group cursor-pointer">
                  <span className="text-sm font-bold text-on-surface-variant group-hover:text-on-surface transition-colors">{pref.label}</span>
                  <span className={`material-symbols-outlined text-3xl ${pref.active ? 'text-primary' : 'text-outline/40'}`} style={{ fontVariationSettings: pref.active ? "'FILL' 1" : "'FILL' 0" }}>
                    {pref.active ? 'toggle_on' : 'toggle_off'}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Account Actions Section */}
          <section className="bg-red-50/50 dark:bg-red-900/10 rounded-3xl p-10 border border-error-container/20">
            <h2 className="text-xl font-bold text-error flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dangerous</span>
              Danger Zone
            </h2>
            <div className="space-y-6">
              <button 
                className="w-full bg-white dark:bg-slate-900 text-on-surface border border-outline-variant/30 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-surface transition-all active:scale-[0.98] shadow-sm"
              >
                <span className="material-symbols-outlined text-sm">logout</span>
                Sign out of ScholrX
              </button>
              <p className="text-[10px] text-on-surface-variant px-6 text-center leading-relaxed font-bold uppercase tracking-wider opacity-60">
                Deleting your account will permanently purge your administrative logs and record ownership. This action is irreversible.
              </p>
              <button className="w-full text-error font-black text-xs py-3 hover:bg-error/10 rounded-xl transition-all tracking-widest uppercase">
                Delete Administrator Account
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
