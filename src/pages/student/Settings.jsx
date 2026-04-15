import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';

export default function Settings() {
  const { theme, setTheme } = useOutletContext();
  const [compactMode, setCompactMode] = useState(false);
  const [spiWeights, setSpiWeights] = useState({
    academics: 0.3,
    dsa: 0.2,
    projects: 0.2,
    certifications: 0.1
  });

  return (
    <div className="max-w-6xl mx-auto px-10 py-12">
      {/* Page Header */}
      <div className="mb-12">
        <h2 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2">Settings</h2>
        <p className="text-lg text-on-surface-variant font-medium">Manage your account and preferences</p>
      </div>

      {/* Bento Layout Sections */}
      <div className="grid grid-cols-12 gap-8">
        {/* Profile Settings */}
        <section className="col-span-12 bg-surface-container-lowest rounded-3xl p-8 shadow-sm">
          <div className="flex items-start justify-between mb-8">
            <div className="flex items-center gap-6">
              <div className="relative">
                <img 
                  className="w-24 h-24 rounded-full object-cover shadow-lg ring-4 ring-white" 
                  alt="Profile Avatar"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6f-1IH0XmIkzDaqPN9R88lcoYLjmmzIn2QggJVO_kDkVoBLffFKUjxqdgNVkRDSDbeiQpDEpGstTKW15c7tR8KBPLfixgHedWsyXYi2cx9wBEDuvEpB9ojJI38N9sC5P7ij81Brl6-JxblTYmA_WSklU145-6dQ4BJyGkEVP8NauEnQYw20m9Zwy3YS_lWucltxkwyPcwHpuRTnEPm0X_njqixrrUPclvEbKZG-r3MUR11eattykTcRn0L5Qc96hBKJZyK9N87Ho"
                />
                <button className="absolute bottom-0 right-0 p-2 bg-primary text-on-primary rounded-full shadow-md hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined text-sm">edit</span>
                </button>
              </div>
              <div>
                <h3 className="text-xl font-bold text-on-surface">Profile Settings</h3>
                <p className="text-sm text-on-surface-variant">Update your public identity on ScholrX</p>
              </div>
            </div>
            <button className="px-6 py-2.5 bg-primary text-on-primary font-bold rounded-xl hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95">Save Changes</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Full Name</label>
              <input className="w-full bg-surface-container-low border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg py-3 text-sm transition-all px-4" type="text" defaultValue="Alex Rivera"/>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Email Address</label>
              <input className="w-full bg-surface-container-highest border-none rounded-lg py-3 text-sm text-on-surface-variant cursor-not-allowed px-4" readOnly type="email" defaultValue="alex.rivera@scholrx.edu"/>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Phone Number</label>
              <input className="w-full bg-surface-container-low border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg py-3 text-sm transition-all px-4" placeholder="+1 (555) 000-0000" type="text"/>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">College</label>
              <input className="w-full bg-surface-container-low border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg py-3 text-sm transition-all px-4" type="text" defaultValue="Stanford University"/>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Branch</label>
              <input className="w-full bg-surface-container-low border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg py-3 text-sm transition-all px-4" type="text" defaultValue="Computer Science"/>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Year</label>
              <div className="relative">
                <select className="w-full bg-surface-container-low border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg py-3 text-sm transition-all px-4 appearance-none cursor-pointer">
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option selected>4th Year</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">expand_more</span>
              </div>
            </div>
            <div className="md:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-on-surface-variant uppercase ml-1">Bio</label>
              <textarea className="w-full bg-surface-container-low border-b-2 border-transparent focus:border-primary focus:ring-0 rounded-lg py-3 text-sm transition-all resize-none px-4" placeholder="Write a short academic bio..." rows={3}></textarea>
            </div>
          </div>
        </section>

        {/* SPI Preferences - Hidden for now but code preserved */}
        {false && (
          <section className="col-span-12 lg:col-span-4 bg-surface-container-lowest rounded-3xl p-8 shadow-sm flex flex-col">
            <div className="mb-8">
              <h3 className="text-xl font-bold text-on-surface">SPI Preferences</h3>
              <p className="text-sm text-on-surface-variant">Configure how your index is calculated</p>
            </div>
            
            <div className="flex p-1 bg-surface-container-low rounded-xl mb-8">
              <button className="flex-1 py-2 text-xs font-bold rounded-lg text-on-surface-variant hover:bg-white/50 transition-colors">Default</button>
              <button className="flex-1 py-2 text-xs font-bold rounded-lg bg-white shadow-sm text-primary">Custom View</button>
            </div>

            <div className="space-y-6 flex-1">
              {/* Custom Sliders */}
              {Object.entries(spiWeights).map(([key, value]) => (
                <div key={key} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-on-surface-variant uppercase">
                    <span>{key}</span>
                    <span className="text-primary font-extrabold">{value.toFixed(1)}</span>
                  </div>
                  <input 
                    className="w-full h-1.5 bg-secondary-container rounded-full appearance-none cursor-pointer accent-primary" 
                    type="range" 
                    min="0" 
                    max="1" 
                    step="0.1" 
                    value={value}
                    onChange={(e) => setSpiWeights({...spiWeights, [key]: parseFloat(e.target.value)})}
                  />
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-surface-container">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-bold text-on-surface">Total Weight</p>
                <span className="text-lg font-extrabold text-primary">
                  {Object.values(spiWeights).reduce((a, b) => a + b, 0).toFixed(1)}
                </span>
              </div>
              <button 
                onClick={() => setSpiWeights({ academics: 0.3, dsa: 0.2, projects: 0.2, certifications: 0.1 })}
                className="w-full py-2.5 bg-surface-container-low text-primary font-bold rounded-xl hover:bg-surface-container-high transition-colors text-sm"
              >
                Reset to Default
              </button>
            </div>
          </section>
        )}

        {/* Notifications */}
        <section className="col-span-12 lg:col-span-6 bg-surface-container-lowest rounded-3xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <span className="material-symbols-outlined text-primary">notifications_active</span>
            <h3 className="text-xl font-bold text-on-surface">Notifications</h3>
          </div>
          
          <div className="space-y-6">
            {[
              { id: 'email', label: 'Email Notifications', desc: 'Receive daily updates via email' },
              { id: 'alerts', label: 'Upload Alerts', desc: 'Notify when document processing is complete' },
              { id: 'weekly', label: 'Weekly Report', desc: 'Summary of your SPI progress' },
              { id: 'placement', label: 'Placement Updates', desc: 'Important campus recruitment alerts' }
            ].map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-on-surface">{item.label}</p>
                  <p className="text-xs text-on-surface-variant font-medium">{item.desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input defaultChecked className="sr-only peer" type="checkbox"/>
                  <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            ))}
          </div>
        </section>

        {/* Account Security */}
        <section className="col-span-12 lg:col-span-6 bg-surface-container-lowest rounded-3xl p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <span className="material-symbols-outlined text-primary">shield_lock</span>
            <h3 className="text-xl font-bold text-on-surface">Account Security</h3>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl">
              <div>
                <p className="text-sm font-bold text-on-surface">Password</p>
                <p className="text-xs text-on-surface-variant font-medium">Last changed 3 months ago</p>
              </div>
              <button className="px-5 py-2.5 bg-white text-primary text-xs font-extrabold rounded-xl shadow-sm border border-surface-container-high hover:bg-surface-container-highest transition-colors active:scale-95">Change Password</button>
            </div>
            
            <div className="flex items-center justify-between px-2">
              <div>
                <p className="text-sm font-bold text-on-surface">2-Step Verification</p>
                <p className="text-xs text-on-surface-variant font-medium">Secure your account with MFA</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input className="sr-only peer" type="checkbox"/>
                <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="pt-4 border-t border-surface-container mt-2">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-4">Active Sessions</p>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center">
                      <span className="material-symbols-outlined text-sm text-on-surface-variant">laptop_mac</span>
                    </div>
                    <div>
                      <span className="font-bold text-on-surface block">Chrome on macOS</span>
                      <span className="text-primary font-bold">Current Session</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-surface-container-low flex items-center justify-center">
                      <span className="material-symbols-outlined text-sm text-on-surface-variant">smartphone</span>
                    </div>
                    <div>
                      <span className="font-bold text-on-surface block">iPhone 13 - London, UK</span>
                      <span className="text-on-surface-variant font-medium">2 hours ago</span>
                    </div>
                  </div>
                  <button className="text-error font-extrabold uppercase tracking-tighter hover:underline">Logout</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Data & Appearance Column */}
        <div className="col-span-12 lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Data & Storage */}
          <section className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-on-surface mb-6">Data & Storage</h3>
              <div className="mb-6">
                <div className="flex justify-between text-[10px] font-bold text-on-surface-variant uppercase mb-2">
                  <span>Storage Used</span>
                  <span className="text-primary">1.2 GB / 5 GB</span>
                </div>
                <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                  <div className="w-[24%] h-full bg-primary rounded-full transition-all duration-500"></div>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between px-5 py-3.5 bg-surface-container-low rounded-xl text-xs font-bold text-on-surface hover:bg-surface-container-high transition-colors group">
                <span>Download Data</span>
                <span className="material-symbols-outlined text-sm group-hover:translate-y-0.5 transition-transform">download</span>
              </button>
              <button className="w-full flex items-center justify-between px-5 py-3.5 border border-error/20 text-xs font-bold text-error rounded-xl hover:bg-error/5 transition-colors group">
                <span>Clear All Uploads</span>
                <span className="material-symbols-outlined text-sm group-hover:rotate-12 transition-transform">delete_sweep</span>
              </button>
            </div>
          </section>

          {/* Privacy */}
          <section className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm">
            <h3 className="text-lg font-bold text-on-surface mb-6">Privacy</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-bold text-on-surface block">Profile Visibility</span>
                  <p className="text-[10px] text-on-surface-variant font-medium">Who can find your public profile</p>
                </div>
                <select className="text-xs font-bold text-primary bg-surface-container-low border-none focus:ring-0 rounded-lg py-2 px-3">
                  <option>Public</option>
                  <option>Private</option>
                </select>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-bold text-on-surface block">Show SPI Score</span>
                  <p className="text-[10px] text-on-surface-variant font-medium">Display score on your profile</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer scale-90">
                  <input defaultChecked className="sr-only peer" type="checkbox"/>
                  <div className="w-11 h-6 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
            </div>
          </section>

          {/* Appearance */}
          <section className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm">
            <h3 className="text-lg font-bold text-on-surface mb-6">Appearance</h3>
            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold text-on-surface-variant uppercase mb-3 px-1">Theme Mode</p>
                <div className="flex gap-3">
                  <button 
                    onClick={() => setTheme('light')}
                    className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-xl transition-all ${theme === 'light' ? 'ring-2 ring-primary bg-primary/5 text-primary' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-highest'}`}
                  >
                    <span className="material-symbols-outlined text-xl">light_mode</span>
                    <span className="text-[10px] font-bold uppercase">Light</span>
                  </button>
                  <button 
                    onClick={() => setTheme('dark')}
                    className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-xl transition-all ${theme === 'dark' ? 'ring-2 ring-primary bg-primary/5 text-primary' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-highest'}`}
                  >
                    <span className="material-symbols-outlined text-xl">dark_mode</span>
                    <span className="text-[10px] font-bold uppercase">Dark</span>
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-on-surface">Compact Mode</p>
                  <p className="text-[10px] text-on-surface-variant font-medium">High density dashboard layout</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer"
                    checked={compactMode}
                    onChange={() => setCompactMode(!compactMode)}
                  />
                  <div className="w-11 h-6 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
            </div>
          </section>
        </div>

        {/* Account Actions */}
        <section className="col-span-12 bg-white/50 border-2 border-dashed border-error/20 rounded-3xl p-10 text-center">
          <div className="w-16 h-16 bg-error/10 text-error rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="material-symbols-outlined text-3xl">heart_broken</span>
          </div>
          <h3 className="text-2xl font-black text-error mb-2 uppercase tracking-tighter">Danger Zone</h3>
          <p className="text-sm text-on-surface-variant mb-10 max-w-lg mx-auto font-medium">Permanently remove your account and all associated academic data. This action is irreversible.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-3.5 bg-white text-on-surface font-black rounded-xl shadow-sm border border-surface-container-high hover:bg-surface-container-low transition-colors uppercase text-xs tracking-widest">Sign Out Everywhere</button>
            <button className="px-8 py-3.5 bg-error text-white font-black rounded-xl shadow-lg shadow-error/20 hover:bg-error-dim transition-all active:scale-95 uppercase text-xs tracking-widest">Delete My Vault</button>
          </div>
        </section>
      </div>

      {/* Footer Meta */}
      <footer className="mt-16 pt-10 border-t border-surface-container-high text-center">
        <div className="flex items-center justify-center gap-2 text-primary font-bold mb-2">
          <span className="material-symbols-outlined text-lg">verified</span>
          <span className="text-sm tracking-tighter">ScholrX Academy Standard</span>
        </div>
        <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest leading-loose">
          Version 2.4.1-stable • Data Secured via AES-256
        </p>
      </footer>
    </div>
  );
}
