export default function AdminDashboard() {
  return (
    <div className="p-8">
      {/* Editorial Header */}
      <div className="mb-10">
        <h1 className="text-[3.5rem] font-extrabold text-[#1A365D] dark:text-blue-100 leading-tight tracking-tighter">
          Curator's Dashboard
        </h1>
        <p className="text-on-surface-variant text-lg max-w-2xl mt-2 leading-relaxed">
          Welcome back. Overview of academic integrity, record distribution, and user engagement across the ScholrX repository.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {/* Total Users */}
        <div className="bg-surface-container-lowest p-6 rounded-full shadow-sm hover:scale-[1.02] transition-transform duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="material-symbols-outlined p-2 bg-primary-container text-on-primary-container rounded-xl">person_search</span>
            <span className="text-primary font-bold text-xs">+12%</span>
          </div>
          <div className="text-on-surface-variant text-xs font-medium uppercase tracking-widest px-4">Total Users</div>
          <div className="text-3xl font-bold text-[#1A365D] dark:text-blue-100 mt-1 px-4">12,842</div>
        </div>

        {/* Total Records */}
        <div className="bg-surface-container-lowest p-6 rounded-full shadow-sm hover:scale-[1.02] transition-transform duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="material-symbols-outlined p-2 bg-secondary-container text-on-secondary-container rounded-xl">auto_stories</span>
            <span className="text-primary font-bold text-xs">+4%</span>
          </div>
          <div className="text-on-surface-variant text-xs font-medium uppercase tracking-widest px-4">Total Records</div>
          <div className="text-3xl font-bold text-[#1A365D] dark:text-blue-100 mt-1 px-4">45,210</div>
        </div>

        {/* Pending Verifications */}
        <div className="bg-surface-container-lowest p-6 rounded-full shadow-sm hover:scale-[1.02] transition-transform duration-300">
          <div className="flex items-center justify-between mb-4">
            <span className="material-symbols-outlined p-2 bg-tertiary-container text-on-tertiary-container rounded-xl">pending_actions</span>
            <span className="text-error font-bold text-xs px-2">Action</span>
          </div>
          <div className="text-on-surface-variant text-xs font-medium uppercase tracking-widest px-4">Pending</div>
          <div className="text-3xl font-bold text-[#1A365D] dark:text-blue-100 mt-1 px-4">128</div>
        </div>

        {/* Approved Records */}
        <div className="bg-surface-container-lowest p-6 rounded-full shadow-sm hover:scale-[1.02] transition-transform duration-300 border-b-2 border-primary-container">
          <div className="flex items-center justify-between mb-4">
            <span className="material-symbols-outlined p-2 bg-surface-container text-primary rounded-xl">task_alt</span>
            <span className="text-primary font-bold text-xs">98%</span>
          </div>
          <div className="text-on-surface-variant text-xs font-medium uppercase tracking-widest px-4">Approved</div>
          <div className="text-3xl font-bold text-[#1A365D] dark:text-blue-100 mt-1 px-4">44,392</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section: Line Chart (Uploads) */}
        <div className="lg:col-span-2 bg-surface-container-lowest rounded-[48px] p-10 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-[#1A365D] dark:text-blue-100 px-2">Upload Velocity</h2>
            <select className="bg-surface-container text-xs border-none rounded-full px-4 py-2 text-on-surface-variant focus:ring-1 focus:ring-primary">
              <option>Last 30 Days</option>
              <option>Last 6 Months</option>
            </select>
          </div>
          <div className="h-64 flex items-end gap-2 px-4 relative">
            <div className="absolute inset-0 flex flex-col justify-between py-2 text-[10px] text-outline-variant pointer-events-none">
              {[500, 400, 300, 200, 100].map(val => (
                <div key={val} className="border-b border-outline-variant/10 w-full pb-1">{val}</div>
              ))}
            </div>
            <div className="flex-1 bg-primary-container/40 rounded-t-full h-[40%] transition-all hover:bg-primary/20"></div>
            <div className="flex-1 bg-primary-container/40 rounded-t-full h-[55%] transition-all hover:bg-primary/20"></div>
            <div className="flex-1 bg-primary-container/40 rounded-t-full h-[45%] transition-all hover:bg-primary/20"></div>
            <div className="flex-1 bg-primary-container/60 rounded-t-full h-[70%] transition-all hover:bg-primary/20"></div>
            <div className="flex-1 bg-primary-container/40 rounded-t-full h-[60%] transition-all hover:bg-primary/20"></div>
            <div className="flex-1 bg-primary rounded-t-full h-[90%] shadow-lg shadow-primary/20"></div>
            <div className="flex-1 bg-primary-container/40 rounded-t-full h-[75%] transition-all hover:bg-primary/20"></div>
          </div>
          <div className="flex justify-between mt-6 px-4 text-[10px] text-on-surface-variant font-bold tracking-widest uppercase">
            <span>Week 1</span>
            <span>Week 2</span>
            <span>Week 3</span>
            <span>Week 4</span>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="bg-surface-container-lowest rounded-[48px] p-10 shadow-sm">
          <h2 className="text-xl font-bold text-[#1A365D] dark:text-blue-100 mb-8 px-2">Record Categories</h2>
          <div className="space-y-6 px-2">
            {[
              { label: 'Humanities', value: '42%', color: 'bg-primary' },
              { label: 'STEM Research', value: '35%', color: 'bg-secondary' },
              { label: 'Legal Archives', value: '15%', color: 'bg-tertiary' },
              { label: 'Fine Arts', value: '8%', color: 'bg-surface-dim' },
            ].map((cat) => (
              <div key={cat.label} className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-on-surface">
                  <span>{cat.label}</span>
                  <span>{cat.value}</span>
                </div>
                <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden text-transparent transition-all">
                  <div className={`h-full ${cat.color} rounded-full`} style={{ width: cat.value }}></div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 pt-6 border-t border-outline-variant/10 px-2">
            <button className="text-primary text-xs font-bold flex items-center gap-2 hover:gap-3 transition-all">
              View Full Breakdown <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#1A365D] dark:text-blue-100">Recent Curations</h2>
            <button className="text-on-surface-variant hover:text-primary text-sm font-medium">View History</button>
          </div>
          <div className="space-y-4">
            {[
              { category: 'STEM Research', title: 'Quantum Computing in Genomic Analysis', author: 'Dr. Helena Vance', time: '2 mins ago', status: 'VERIFIED', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABka3zV_g1_UMdha-jvFRpjZwsXEE9fecSvMePI9d5D_zfnsXuIfqLNvx3UXqATmrtzltbfYQUArkWOTrsgizq1BX0qXhODUBHhoyIsa5n1RUld39WdRu0ZTwG6JtxkUpBfSoEUNvbLg_tmpDTW5Bdeq8JjUZ_U9xqEQgqNWK8-73KmqFcJOE3bTVWKrurWqu0s5hNdhOOsRA5g2rfS_JeI3PsqWqY6l-6vuTq2Xoie2X9_4wBTTT6fgtEU0hi43PlMIAt7A1NWPk' },
              { category: 'Legal Archives', title: 'The Evolution of Maritime Law (1750-1820)', author: 'Prof. Marcus Thorne', time: '14 mins ago', status: 'PENDING', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDC7fpOAPGFl-p3ENNQtbLkUx3DrZfureJmGy5m_tJ2QhoKpPeyq5M185WGMUpw1oOTKgwe0NsL-LJNCuIDjJ2vrR427C0GKTstBEDotg5NQE5CcNZiJCQzuxgnkLsUWZK0xytFAX5EVNHsOwC1HjaflevXn6F2osjyGOGNLFzSVnaoMC0wjoBqmwr5x0qqa6FeapovfQmOQm0agccRRIk-K4xMvC-OqH5CRbXIvnyU5pyvl9jL421rBIslLmyj6VN1GXNM4X6ZprE' },
              { category: 'Humanities', title: 'Linguistic Shifts in Post-Industrial Europe', author: 'Sarah Jenkins', time: '1 hour ago', status: 'VERIFIED', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZyRPLktMELiXJeJHYZSI3qnFFVLosq7K5T6vMMAH8zh15716AdOiYgNDQzbRMN0bcGNduRqxgCQTtDzh6k6zsWV221VniB8lBsf_cXvoKf3YS_siDJa9GezcSYxXVGbmC3nYzapxB-dWyJfkxQSfCLOku1c0PS6RkXS5rOOw_jIE3Dk_SUbMm6Hy_Ya_MEtwPMx1HKRISXGmLuarvWOxVaJ0UjvOo4DOSUWgiTR_qu6Ds9YO2Cp96t0NtNzLud0vsiynUy1Czmcw' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-6 p-5 bg-surface-container-lowest rounded-full group hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300">
                <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0 border-2 border-surface-container">
                  <img alt="Thumbnail" className="w-full h-full object-cover" src={item.img} />
                </div>
                <div className="flex-1">
                  <div className={`text-[10px] font-bold uppercase tracking-wider mb-0.5 ${item.category.includes('STEM') ? 'text-primary' : item.category.includes('Legal') ? 'text-secondary' : 'text-tertiary'}`}>
                    {item.category}
                  </div>
                  <h3 className="font-bold text-[#1A365D] dark:text-blue-100">{item.title}</h3>
                  <div className="flex items-center gap-3 mt-1 text-xs text-on-surface-variant">
                    <span>{item.author}</span>
                    <span className="w-1 h-1 bg-outline-variant rounded-full"></span>
                    <span>{item.time}</span>
                  </div>
                </div>
                <div className="px-4 text-right">
                  <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase ${item.status === 'VERIFIED' ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container text-on-surface-variant'}`}>
                    {item.status}
                  </span>
                </div>
                <button className="p-3 text-on-surface-variant group-hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-primary p-10 rounded-[48px] h-full flex flex-col justify-between text-on-primary relative overflow-hidden group shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>
            <div>
              <h2 className="text-2xl font-bold mb-4 tracking-tight">Integrity Report</h2>
              <p className="text-sm opacity-80 leading-relaxed font-medium">
                Monthly audit completion is at 94%. We recommend reviewing the latest STEM uploads to maintain curation standards.
              </p>
            </div>
            <div className="mt-8">
              <div className="text-5xl font-extrabold mb-4 tabular-nums">94%</div>
              <div className="w-full h-1.5 bg-white/20 rounded-full mb-8 relative overflow-hidden">
                <div className="absolute left-0 top-0 h-full bg-white rounded-full transition-all duration-1000" style={{ width: '94%' }}></div>
              </div>
              <button className="w-full py-4 bg-white text-primary rounded-full text-xs font-bold hover:bg-primary-fixed transition-all active:scale-95 shadow-lg">
                Run Full Audit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
