export default function AdminAnalytics() {
  return (
    <div className="p-12 max-w-7xl mx-auto">
      <header className="mb-12">
        <h1 className="text-5xl font-extrabold tracking-tight text-on-surface mb-2 leading-none">Performance Index</h1>
        <p className="text-on-surface-variant text-lg max-w-2xl font-medium tracking-tight">A curated overview of institutional academic velocity and verification throughput.</p>
      </header>

      {/* Top Stats Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {/* Stat 1: Avg SPI */}
        <div className="bg-surface-container-lowest p-10 rounded-3xl relative overflow-hidden group shadow-sm border border-outline-variant/5">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-all duration-500 transform group-hover:rotate-12">
            <span className="material-symbols-outlined text-8xl" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
          </div>
          <div className="relative z-10">
            <span className="text-on-surface-variant text-[10px] font-black uppercase tracking-[0.3em] block mb-3 opacity-60">Avg Institutional SPI</span>
            <div className="text-5xl font-black text-primary flex items-baseline gap-2 tracking-tighter">
              8.42
              <span className="text-sm font-bold text-on-surface-variant/40">/ 10.0</span>
            </div>
            <div className="mt-6 flex items-center gap-2">
              <span className="flex items-center text-xs font-black text-green-600 bg-green-100 dark:bg-green-900/40 px-3 py-1 rounded-full">
                <span className="material-symbols-outlined text-xs mr-1 font-black">trending_up</span> 1.2%
              </span>
              <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest px-1">vs last semester</span>
            </div>
          </div>
        </div>

        {/* Stat 2: Total Active Users */}
        <div className="bg-surface-container-lowest p-10 rounded-3xl relative overflow-hidden group shadow-sm border border-outline-variant/5">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-all duration-500 transform group-hover:rotate-12">
            <span className="material-symbols-outlined text-8xl" style={{ fontVariationSettings: "'FILL' 1" }}>group</span>
          </div>
          <div className="relative z-10">
            <span className="text-on-surface-variant text-[10px] font-black uppercase tracking-[0.3em] block mb-3 opacity-60">Total Active Users</span>
            <div className="text-5xl font-black text-primary tracking-tighter">12,840</div>
            <div className="mt-6 flex items-center gap-2">
              <span className="flex items-center text-xs font-black text-green-600 bg-green-100 dark:bg-green-900/40 px-3 py-1 rounded-full">
                <span className="material-symbols-outlined text-xs mr-1 font-black">arrow_upward</span> 412
              </span>
              <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest px-1">new this month</span>
            </div>
          </div>
        </div>

        {/* Stat 3: Quarterly Growth */}
        <div className="bg-gradient-to-br from-primary to-primary-dim p-10 rounded-3xl relative overflow-hidden text-on-primary shadow-2xl shadow-primary/30 transform hover:scale-[1.02] transition-all duration-500">
          <div className="absolute -bottom-8 -right-8 opacity-20 transform rotate-12 group-hover:scale-125 transition-transform">
            <span className="material-symbols-outlined text-[160px]">insights</span>
          </div>
          <div className="relative z-10">
            <span className="text-primary-fixed/60 text-[10px] font-black uppercase tracking-[0.3em] block mb-3">Quarterly Growth</span>
            <div className="text-6xl font-black tracking-tighter tabular-nums">+24.8%</div>
            <div className="mt-8">
              <div className="h-2 w-full bg-white/20 rounded-full relative overflow-hidden">
                <div className="absolute left-0 top-0 h-full bg-white w-3/4 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
              </div>
              <div className="flex justify-between mt-3 text-[10px] font-black uppercase tracking-[0.2em] opacity-80">
                <span>Q1 Target</span>
                <span>75% Achieved</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Analytics Section */}
      <div className="grid grid-cols-12 gap-8">
        {/* Line Chart Component */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-10 rounded-[48px] shadow-sm border border-outline-variant/5">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-2xl font-black text-on-surface tracking-tighter mb-1">Record Upload Velocity</h3>
              <p className="text-on-surface-variant text-sm font-medium">Monthly distribution of academic credential uploads</p>
            </div>
            <div className="flex bg-surface-container-low p-1.5 rounded-2xl">
              <button className="px-6 py-2 text-[10px] font-black uppercase tracking-widest bg-surface-container-lowest text-primary rounded-xl shadow-md">Monthly</button>
              <button className="px-6 py-2 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 hover:text-on-surface transition-colors">Weekly</button>
            </div>
          </div>
          {/* Chart Visualization */}
          <div className="h-72 relative flex items-end justify-between gap-3 border-b-2 border-surface-container-high pb-6">
            <div className="absolute inset-0 flex flex-col justify-between py-2 text-[10px] text-outline-variant/40 font-black pointer-events-none">
              {[100, 80, 60, 40, 20, 0].map(v => (
                <div key={v} className="border-b border-outline-variant/10 w-full pb-1 flex justify-between uppercase">
                  <span>{v}%</span>
                </div>
              ))}
            </div>
            {[45, 62, 55, 85, 70, 95, 78].map((h, i) => (
              <div 
                key={i} 
                className={`flex-1 ${i === 5 ? 'bg-primary shadow-[0_-10px_20px_rgba(69,95,136,0.2)]' : 'bg-primary-container/40 hover:bg-primary-container/60'} rounded-2xl transition-all duration-500 cursor-pointer group relative`} 
                style={{ height: `${h}%` }}
              >
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-on-surface text-surface text-[10px] font-black py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  {h}k
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-6 px-4">
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map(m => (
              <span key={m} className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-60">{m}</span>
            ))}
          </div>
        </div>

        {/* Pie Chart Component */}
        <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest p-10 rounded-[48px] shadow-sm border border-outline-variant/5 flex flex-col">
          <div className="mb-10">
            <h3 className="text-2xl font-black text-on-surface tracking-tighter mb-1 text-center lg:text-left">Distribution</h3>
            <p className="text-on-surface-variant text-sm font-medium text-center lg:text-left">Records categorized by faculty</p>
          </div>
          <div className="flex-1 flex flex-col justify-center items-center gap-12">
            <div className="relative w-48 h-48 rounded-full flex items-center justify-center p-2 shadow-2xl" style={{ background: 'conic-gradient(#455f88 0% 45%, #d3e4fe 45% 75%, #5d5d78 75% 100%)' }}>
              <div className="w-28 h-28 bg-surface-container-lowest rounded-full flex flex-col items-center justify-center shadow-inner">
                <span className="text-3xl font-black text-on-surface tracking-tighter">1.2k</span>
                <span className="text-[8px] font-black uppercase tracking-widest text-on-surface-variant opacity-60">Total Units</span>
              </div>
            </div>
            <div className="w-full space-y-5 px-4 font-manrope">
              {[
                { label: 'Engineering', val: '45%', color: 'bg-primary' },
                { label: 'Humanities', val: '30%', color: 'bg-secondary-container' },
                { label: 'Applied Sciences', val: '25%', color: 'bg-tertiary' },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between group cursor-default">
                  <div className="flex items-center gap-3">
                    <div className={`w-3.5 h-3.5 rounded-full ${row.color} shadow-sm group-hover:scale-125 transition-transform`}></div>
                    <span className="text-sm font-bold text-on-surface-variant group-hover:text-on-surface transition-colors">{row.label}</span>
                  </div>
                  <span className="text-sm font-black text-on-surface">{row.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Efficiency Bar Chart */}
      <div className="mt-12 bg-surface-container-lowest p-10 rounded-[48px] shadow-sm border border-outline-variant/5">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6 px-2">
          <div>
            <h3 className="text-2xl font-black text-on-surface tracking-tighter mb-1">Verification Efficiency</h3>
            <p className="text-on-surface-variant text-sm font-medium">Status of records submitted through the verification pipeline</p>
          </div>
          <div className="flex flex-wrap gap-6">
            {[ {label: 'Verified', color: 'bg-primary'}, {label: 'Rejected', color: 'bg-error-container'}, {label: 'Pending', color: 'bg-surface-container-high'} ].map(l => (
              <div key={l.label} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-sm ${l.color}`}></div>
                <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">{l.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-8 px-2">
          {[
            { tag: 'Blockchain Consensus', status: '92% Accurate', w: [75, 10, 15] },
            { tag: 'Manual Review Pool', status: '48h Avg Time', w: [60, 15, 25] },
            { tag: 'Cross-Institutional Bridge', status: '100% Connectivity', w: [88, 2, 10] },
          ].map((bar, i) => (
            <div key={i} className="space-y-3">
              <div className="flex justify-between text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-60">
                <span>{bar.tag}</span>
                <span className="text-primary">{bar.status}</span>
              </div>
              <div className="h-5 w-full flex rounded-full overflow-hidden bg-surface-container-low/50 shadow-inner">
                <div className="h-full bg-primary shadow-sm" style={{ width: `${bar.w[0]}%` }}></div>
                <div className="h-full bg-error-container shadow-sm" style={{ width: `${bar.w[1]}%` }}></div>
                <div className="h-full bg-surface-container-high transition-all" style={{ width: `${bar.w[2]}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Footer Feed */}
      <section className="mt-12 bg-surface-container/30 p-10 rounded-[48px] border border-outline-variant/5">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-8 px-2">Recent Curator Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'New Batch Verified', time: '2 mins ago', icon: 'history_edu', color: 'bg-primary-container text-primary' },
            { title: 'Database Synced', time: '14 mins ago', icon: 'sync', color: 'bg-secondary-container text-secondary' },
            { title: 'Weekly Digest Sent', time: '1 hour ago', icon: 'mail', color: 'bg-tertiary-container text-tertiary' },
            { title: 'Audit Complete', time: '3 hours ago', icon: 'security', color: 'bg-primary text-white shadow-lg' },
          ].map((act, i) => (
            <div key={i} className="bg-surface-container-lowest p-6 rounded-3xl flex items-center gap-5 shadow-sm hover:scale-105 transition-transform duration-300 transform cursor-pointer border border-outline-variant/5 group">
              <div className={`w-12 h-12 rounded-2xl ${act.color} flex items-center justify-center group-hover:rotate-12 transition-transform`}>
                <span className="material-symbols-outlined text-lg font-bold">{act.icon}</span>
              </div>
              <div>
                <div className="text-sm font-black text-on-surface tracking-tight mb-0.5">{act.title}</div>
                <div className="text-[9px] text-on-surface-variant uppercase font-black tracking-widest opacity-60">{act.time}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
