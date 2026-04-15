export default function AdminUsers() {
  const users = [
    { name: 'Elena Moretti', email: 'elena.m@scholrx.edu', inst: 'Bologna University', dept: 'Physics Department', role: 'Student', status: 'Active', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdiSP_FfAGeE9xBFGYFJl4QBJGnLC8xODFvjSh5Mlq_fUnyMeugcaIFHdZXB_t43eSXyh6-d7Z7jCikXb-nYFgJX8bpfF2GcnfetNO3T7-wEWi0HcZiJ1Gsrq2deZiiLT5Lxw0GlD3WnRXhAd0weJLPUR5Z0QVYopsxNpHZrDmePu9TYt6ZDiof8Bmd47nImo30JedYChmyvruQx9rg5KRobq1Dnn0KYJHwuAaZ79tQrwtWSq-2X0lIr2mjFF0pZ5YwZaX1Bhy4cs' },
    { name: 'Dr. Julian Vance', email: 'j.vance@scholrx.edu', inst: 'Cambridge Institute', dept: 'Global Ethics', role: 'Admin', status: 'Active', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9qonI8vW3bac6-sngL9JMT1-qRH_m3fBqsHtTyh92eo6KFTI9VleRQLWLf5e7Qk28cTJH0fquJpkD2j0hgFdHeOpUYkuv_s0ZyqD9d3dTwpkWL4rGrAwUBQJP0wo7boFYB5FR703_aZPOnhzp5HE-1ey-p-1G-7XFp3HCULec1f7rrR9TL1zxlcZcYMo0q1eG8cSmtx_HMtmpTXbi7dcE0uk3Bf_4N3mVbwP7ApqT38V_NkHNPQAYrHIEn2A-vxblQjUXnFHk2zc' },
    { name: 'Sana Al-Sayed', email: 'sana.s@scholrx.edu', inst: 'MIT Open Research', dept: 'Bioinformatics', role: 'Student', status: 'Disabled', img: null },
    { name: 'Liam O\'Connor', email: 'liam.oc@scholrx.edu', inst: 'Dublin City College', dept: 'Software Engineering', role: 'Student', status: 'Active', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0Un9HBZfVD9vSNXOI-3rbWMl7E5BCC2vm7zK7Pk5zksfR6U4ckv60AX8N1DmO10fnU3tmOgViJrhqq1qppAhhUT1Xl6OflQfrSYO6pNB9NcGuJZk_Mx_6yUzBQdM6S_UKDxPJ2H6Fx-CUg3sG6UqQK9ZQLmy6oBPWrQZqXRpTRevmDL-Z7gV0dwn1F04SAI4O-sVto5xu1QM1tixYgh6CpjP_2Lk3Eiy-8S_cum4wuPX0xtEkFLxLX9sx57o3iWHDbYI7t2PAX5U' },
  ];

  return (
    <div className="p-12 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-10 flex items-end justify-between">
        <div>
          <h2 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2">User Registry</h2>
          <p className="text-on-surface-variant max-w-lg font-medium leading-relaxed">
            Manage academic access and administrative privileges across the ScholrX ecosystem.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 rounded-full bg-secondary-container text-on-secondary-container font-bold text-sm hover:opacity-90 transition-opacity flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">filter_list</span>
            Filter
          </button>
          <button className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-bold text-sm hover:opacity-90 transition-opacity flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">download</span>
            Export Data
          </button>
        </div>
      </div>

      {/* Bento Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Total Curators', value: '1,284', trend: '12% growth', color: 'border-primary/10' },
          { label: 'Active Students', value: '842', progress: 65, color: 'border-secondary/10' },
          { label: 'Faculty Access', value: '412', note: 'Verified emails', color: 'border-tertiary/10' },
          { label: 'Pending Sync', value: '30', error: true, color: 'border-error/10' },
        ].map((stat, i) => (
          <div key={i} className={`bg-surface-container-lowest p-6 rounded-3xl border-b-4 ${stat.color} shadow-sm transition-transform hover:scale-[1.02]`}>
            <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-2">{stat.label}</p>
            <p className="text-3xl font-black text-on-surface tracking-tighter">{stat.value}</p>
            {stat.trend && (
              <div className="mt-3 text-[10px] text-primary flex items-center gap-1 font-bold">
                <span className="material-symbols-outlined text-xs">trending_up</span>
                {stat.trend}
              </div>
            )}
            {stat.progress && (
              <div className="mt-4 h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-secondary-dim rounded-full transition-all" style={{ width: `${stat.progress}%` }}></div>
              </div>
            )}
            {stat.note && <p className="mt-3 text-[10px] text-on-surface-variant italic font-medium">{stat.note}</p>}
            {stat.error && <p className="mt-3 text-[10px] text-error font-bold uppercase tracking-widest">Action required</p>}
          </div>
        ))}
      </div>

      {/* Table Container */}
      <div className="bg-surface-container-lowest rounded-[40px] overflow-hidden shadow-2xl shadow-on-surface/5 border border-outline-variant/10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/50 border-b border-outline-variant/10">
                <th className="px-8 py-6 text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Curator</th>
                <th className="px-6 py-6 text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Institution</th>
                <th className="px-6 py-6 text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Role</th>
                <th className="px-6 py-6 text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Status</th>
                <th className="px-6 py-6 text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/5">
              {users.map((user, i) => (
                <tr key={i} className="hover:bg-surface-container-low/30 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-primary/5 bg-surface-container flex items-center justify-center">
                        {user.img ? (
                          <img className="w-full h-full object-cover" src={user.img} alt={user.name} />
                        ) : (
                          <span className="material-symbols-outlined text-on-surface-variant">person</span>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-on-surface leading-tight">{user.name}</p>
                        <p className="text-xs text-on-surface-variant">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-sm text-secondary font-bold">{user.inst}</p>
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter font-semibold">{user.dept}</p>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${user.role === 'Admin' ? 'bg-tertiary-container text-on-tertiary-container' : 'bg-primary-container text-on-primary-container'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-surface-dim'}`}></div>
                      <span className={`text-xs font-bold ${user.status === 'Active' ? 'text-on-surface' : 'text-on-surface-variant italic'}`}>{user.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                      <button className="p-2.5 hover:bg-surface-container-high rounded-xl text-primary transition-all shadow-sm" title="View Profile">
                        <span className="material-symbols-outlined text-lg">visibility</span>
                      </button>
                      <button className={`p-2.5 rounded-xl transition-all shadow-sm ${user.status === 'Active' ? 'hover:bg-error-container/20 text-error' : 'hover:bg-emerald-100 text-emerald-600'}`}>
                        <span className="material-symbols-outlined text-lg">{user.status === 'Active' ? 'block' : 'check_circle'}</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="px-8 py-6 bg-surface-container-low/30 border-t border-outline-variant/10 flex items-center justify-between font-manrope">
          <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest opacity-60">Showing 1 to 4 of 1,284 curators</p>
          <div className="flex gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-surface-container-high text-on-surface-variant transition-all">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-primary text-on-primary text-xs font-black shadow-lg shadow-primary/20">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-surface-container-high text-on-surface-variant text-xs font-bold transition-all">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-surface-container-high text-on-surface-variant transition-all">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
