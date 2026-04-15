export default function SPIAnalytics() {
  return (
    <div className="p-12">
      <header className="mb-12 flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tighter text-primary">SPI Analytics</h2>
          <p className="text-on-surface-variant mt-2 font-medium">Scholastic Performance Index • Real-time Calculation</p>
        </div>
        {/* SPI Type Toggle */}
        <div className="bg-surface-container p-1 rounded-full flex gap-1">
          <button className="px-6 py-2 rounded-full text-sm font-bold bg-surface-container-lowest text-primary shadow-sm">Default SPI</button>
          <button className="px-6 py-2 rounded-full text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">Custom SPI</button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {/* Left: Config & Weighting */}
        <div className="col-span-12 lg:col-span-5 space-y-8">
          <section className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold tracking-tight">Weighting Profile</h3>
              <span className="px-3 py-1 bg-primary-container text-on-primary-container text-[10px] font-bold rounded-full uppercase tracking-widest">Total: 1.0</span>
            </div>
            <div className="space-y-6">
              {[
                { label: 'Academics (GPA)', value: '0.40', width: '40%' },
                { label: 'DSA Proficiency', value: '0.25', width: '25%' },
                { label: 'Projects & Open Source', value: '0.15', width: '15%' },
                { label: 'Certifications', value: '0.10', width: '10%' },
                { label: 'Hackathons', value: '0.05', width: '5%' },
                { label: 'Research Publications', value: '0.05', width: '5%' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs font-bold mb-2 uppercase tracking-tighter text-on-surface-variant">
                    <span>{item.label}</span>
                    <span>{item.value}</span>
                  </div>
                  <div className="h-1.5 w-full bg-secondary-container rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: item.width }} />
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 py-4 border-2 border-dashed border-outline-variant/30 text-on-surface-variant rounded-xl font-bold text-sm hover:border-primary/40 hover:text-primary transition-all">
              Reset to Institutional Standard
            </button>
          </section>
        </div>

        {/* Right: Results & Big Score */}
        <div className="col-span-12 lg:col-span-7 space-y-8">
          {/* Main Score Bloom */}
          <div className="bg-surface-container-lowest p-10 rounded-2xl flex items-center justify-between shadow-sm relative overflow-hidden group">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl group-hover:bg-primary-container/40 transition-colors duration-500" />
            <div className="relative z-10">
              <span className="text-xs font-black uppercase tracking-[0.3em] text-on-surface-variant">Aggregate SPI</span>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-8xl font-extrabold tracking-tighter text-primary">8.72</span>
                <span className="text-2xl font-bold text-outline">/10</span>
              </div>
              <div className="mt-4 flex gap-3">
                <span className="px-3 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>arrow_upward</span>
                  0.4 Growth
                </span>
                <span className="px-3 py-1 bg-surface-container text-on-secondary-container text-[10px] font-bold rounded-full">Percentile: 94th</span>
              </div>
            </div>
            <div className="relative z-10 hidden sm:block">
              <div className="w-40 h-40 rounded-full border-[12px] border-primary/10 flex items-center justify-center relative">
                <div className="absolute inset-0 border-[12px] border-primary border-t-transparent border-l-transparent rounded-full rotate-45" />
                <span className="material-symbols-outlined text-primary text-5xl opacity-40">analytics</span>
              </div>
            </div>
          </div>

          {/* Breakdown Bento Grid */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-surface-container-low p-6 rounded-2xl group hover:bg-surface-container-high transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary-container text-on-primary-container rounded-lg">
                  <span className="material-symbols-outlined">school</span>
                </div>
                <h4 className="font-bold text-sm tracking-tight">Academic Grade</h4>
              </div>
              <p className="text-2xl font-extrabold text-primary">A+</p>
              <p className="text-[10px] text-on-surface-variant mt-1 font-semibold uppercase tracking-wider">Weighted Impact: 3.48</p>
            </div>
            <div className="bg-surface-container-low p-6 rounded-2xl group hover:bg-surface-container-high transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-secondary-container text-on-secondary-container rounded-lg">
                  <span className="material-symbols-outlined">code</span>
                </div>
                <h4 className="font-bold text-sm tracking-tight">Technical Mastery</h4>
              </div>
              <p className="text-2xl font-extrabold text-primary">Top 5%</p>
              <p className="text-[10px] text-on-surface-variant mt-1 font-semibold uppercase tracking-wider">Weighted Impact: 2.15</p>
            </div>
            <div className="col-span-2 bg-linear-to-r from-primary to-primary-dim p-8 rounded-2xl text-on-primary flex justify-between items-center">
              <div>
                <h4 className="text-lg font-bold tracking-tight">Placement Probability</h4>
                <p className="text-on-primary/80 text-sm mt-1">Based on current SPI weighting &amp; market trends</p>
              </div>
              <div className="text-right">
                <span className="text-4xl font-extrabold tracking-tight">92%</span>
                <div className="text-[10px] font-bold opacity-70 uppercase tracking-widest mt-1">High Confidence</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* History/Comparison Row */}
      <section className="mt-12">
        <h3 className="text-sm font-black uppercase tracking-[0.2em] text-on-surface-variant mb-6">Historical Comparison</h3>
        <div className="bg-surface-container-low p-2 rounded-2xl flex flex-col md:flex-row gap-2">
          <div className="flex-1 bg-surface-container-lowest p-6 rounded-2xl flex justify-between items-center shadow-sm">
            <div>
              <p className="text-[10px] font-bold text-outline uppercase tracking-wider">Previous Semester</p>
              <p className="text-xl font-bold text-on-surface">8.32 SPI</p>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant/40">history</span>
          </div>
          <div className="flex-1 bg-surface-container-lowest p-6 rounded-2xl flex justify-between items-center shadow-sm">
            <div>
              <p className="text-[10px] font-bold text-outline uppercase tracking-wider">Department Average</p>
              <p className="text-xl font-bold text-on-surface">7.45 SPI</p>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant/40">groups</span>
          </div>
          <div className="flex-1 bg-surface-container-lowest p-6 rounded-2xl flex justify-between items-center shadow-sm">
            <div>
              <p className="text-[10px] font-bold text-outline uppercase tracking-wider">Target for Tier-1</p>
              <p className="text-xl font-bold text-on-surface">9.00 SPI</p>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant/40">flag</span>
          </div>
        </div>
      </section>
    </div>
  );
}
