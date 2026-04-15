export default function AdminDiscussion() {
  const posts = [
    {
      author: 'Dr. Elena Sterling',
      handle: 'Oct 24, 2023 · 2:15 PM',
      content: 'How should we address the ethical implications of Large Language Models in introductory linguistics courses? I\'ve noticed a significant shift in student submissions this semester.',
      comments: 48,
      views: '1.2k',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmEc_3ndFhHmGIOoDVR-K1yXyGwj7-MmRmoX2A6vdtAAzojEm6t6A3UeITAxFQfdxBEP2s6ik0LSPujtNC3sBsbQly1Z0ng4KxUjMWCqmusRK9TA98SychCb4QouSkd1ygqgw-d29EDnPULEe5l13MNp2XF5uEHH_RbtL6MfVGB67GzR6X2y1HfOxEiEzCP7jvqHgEQKsuaWx3mcoHPfjSFHJQhp8A_xbwvjgK2SFqQDaGskF4h-ajGbbaX03La1m16uxP0RkyJnY',
      flagged: false
    },
    {
      author: 'Marcus Chen',
      handle: 'Oct 23, 2023 · 9:45 AM',
      content: 'New study proposal: Cross-cultural analysis of student motivation during remote learning phases. Seeking collaborators from the European history department.',
      comments: 12,
      views: 430,
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDTvwzMwgwtw9JWKa6SDln3sSuSleYzYnKDicpR1JdrHTU2c22gF8jm_9GEmU3oOQ3X9RydyE5f70ALFIvNPtqwvOMDTGlbudt4dCAAw0ATdS5E4LxMosFEIQdM-_Nu77qGmDhXUAtn4-BBrOGlx0AtD772pBU9l1WE2G3DPHJzRFgivL3ndlz91AymlrAsb9o7808VBGGX70gO7K-qQhHBEPAAVenqLfL0bQ5HQhDn_EzmHaD1U__jz1fHk9H2SgMKildA6IIlDtY',
      flagged: false
    },
    {
      author: 'Sarah Jenkins',
      handle: 'Flagged for potential academic dishonesty',
      content: '"Does anyone have the full answer key for the Advanced Microeconomics midterm? I heard there\'s a leaked version on Discord..."',
      comments: 3,
      views: 89,
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBY54yzoLROpawfxLYRjaTJkS9sMajtWzvSV3ByWUCOkEaRUf4FZHOEstBsMMe-gHGd7tdBw5Mokg007psO9v5vS552W0v7XSPLAOSyRws1-77c5BebFOjiRIMSGg3hOxn-chGyfo1DTS0Y3SjMM3gyiUgmLIarj4fwV1NuThdgLuJyDSp1OV0DteWrJJLdQNvObDX0j6-BzVuBekRcKyTSE9laB2flmAxulBjYBWTM5AB0gUFg3WS4iVyeYznZDQrVOFruHfgtv0E',
      flagged: true
    },
    {
      author: 'Prof. Liam Vance',
      handle: 'Oct 22, 2023 · 5:00 PM',
      content: 'Reminder: The open forum for the new faculty peer-review system starts tomorrow. We\'ll be discussing transparency in citation metrics.',
      comments: 92,
      views: '2.4k',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2fqd-b8A8mg_rI87pAoEujMxAa5Ql5UcxQjFQyGVdW5C20k-OoyLDZngOmAKqHLfwhrB6KYsbr90kNe6ZdNmZEnHz3anRrDBkKi2NVvN5xhF0UoosnAU8I_dNX6mtaY9GtWyuJbdUZSNiPrhU7C2eawgjWdawAP8qEIWrFXtQgwnnFSF0U3cFmTAlYqnrDgjw3_f9fypEALYj3P3uJRVoTKgsghKDapPPXxz7SY98Qa07t2P_LxgrbzVwpWLIvTYFabiO94FpPhc',
      flagged: false
    }
  ];

  return (
    <div className="p-12 max-w-7xl mx-auto">
      {/* Header Section */}
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3">
          <p className="text-primary font-black tracking-[0.3em] text-[10px] uppercase opacity-70">Curated Feed</p>
          <h2 className="text-display-lg text-5xl font-black tracking-tighter text-on-surface leading-tight">Discussion Control</h2>
          <p className="text-on-surface-variant max-w-lg leading-relaxed font-bold tracking-tight opacity-80">
            Oversee academic discourse, moderate student engagement, and curate high-quality pedagogical exchanges within the ScholrX network.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-surface-container-low/50 dark:bg-slate-900/50 px-8 py-6 rounded-[32px] shadow-inner border border-outline-variant/5">
            <p className="text-[10px] font-black uppercase text-on-surface-variant/50 tracking-widest mb-1">Active Posts</p>
            <p className="text-3xl font-black text-on-surface tracking-tighter tabular-nums">1,284</p>
          </div>
          <div className="bg-error-container/10 px-8 py-6 rounded-[32px] border border-error/5">
            <p className="text-[10px] font-black uppercase text-error/60 tracking-widest mb-1">Reports</p>
            <p className="text-3xl font-black text-error tracking-tighter tabular-nums">12</p>
          </div>
        </div>
      </header>

      {/* Discussion Feed */}
      <section className="space-y-6">
        {/* Filters/Controls */}
        <div className="flex items-center justify-between mb-10 px-2">
          <div className="flex gap-3 bg-surface-container-low p-1.5 rounded-full">
            <button className="px-6 py-2 rounded-full bg-primary text-on-primary text-xs font-black shadow-lg shadow-primary/20">All Posts</button>
            <button className="px-6 py-2 rounded-full text-on-surface-variant/60 hover:text-on-surface text-xs font-black transition-colors">Flagged</button>
            <button className="px-6 py-2 rounded-full text-on-surface-variant/60 hover:text-on-surface text-xs font-black transition-colors">Archived</button>
          </div>
          <button className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-widest hover:translate-x-1 transition-transform">
            <span className="material-symbols-outlined text-lg">filter_list</span>
            Advanced Filters
          </button>
        </div>

        {/* Discussion Items */}
        {posts.map((post, i) => (
          <div 
            key={i} 
            className={`group p-8 rounded-[48px] transition-all duration-500 hover:shadow-2xl hover:shadow-on-surface/5 flex flex-col md:flex-row gap-10 items-start relative border ${post.flagged ? 'bg-error-container/5 border-error/10' : 'bg-surface-container-lowest border-outline-variant/10 hover:border-primary/20'}`}
          >
            <div className="flex-shrink-0 relative">
              <div className="w-16 h-16 rounded-[24px] overflow-hidden ring-4 ring-surface shadow-xl">
                {post.img ? (
                  <img className={`w-full h-full object-cover ${post.flagged ? 'grayscale opacity-60' : ''}`} src={post.img} alt={post.author} />
                ) : (
                  <div className="w-full h-full bg-surface-container flex items-center justify-center text-on-surface-variant">
                    <span className="material-symbols-outlined">person</span>
                  </div>
                )}
              </div>
              {post.flagged && (
                <div className="absolute -top-2 -right-2 bg-error w-6 h-6 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                  <span className="material-symbols-outlined text-[10px] text-white font-black">priority_high</span>
                </div>
              )}
            </div>

            <div className="flex-1 space-y-4 pt-1">
              <div className="flex items-center gap-4">
                <h3 className={`font-black text-xl tracking-tight transition-colors ${post.flagged ? 'text-error' : 'text-on-surface group-hover:text-primary'}`}>
                  {post.author}
                </h3>
                <span className={`w-1.5 h-1.5 rounded-full ${post.flagged ? 'bg-error/30' : 'bg-surface-dim'}`}></span>
                <span className={`text-xs font-bold uppercase tracking-widest ${post.flagged ? 'text-error' : 'text-on-surface-variant/60'}`}>
                  {post.handle}
                </span>
              </div>
              <p className={`text-lg leading-relaxed font-bold tracking-tight ${post.flagged ? 'text-on-secondary-container/60 italic' : 'text-on-secondary-container'}`}>
                {post.content}
              </p>
              <div className="flex items-center gap-8 pt-3">
                <div className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-widest cursor-pointer hover:opacity-70 transition-opacity">
                  <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>chat_bubble</span>
                  {post.comments} Comments
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant/60 font-black text-xs uppercase tracking-widest">
                  <span className="material-symbols-outlined text-xl">visibility</span>
                  {post.views} Views
                </div>
              </div>
            </div>

            <div className="flex md:flex-col gap-3 w-full md:w-48 self-stretch justify-end">
              <button className="flex-1 md:flex-none py-4 px-6 rounded-[20px] bg-secondary-container text-on-secondary-container text-xs font-black uppercase tracking-widest hover:bg-primary-container transition-all hover:scale-105 active:scale-95 shadow-sm">
                View comments
              </button>
              <button className={`flex-1 md:flex-none py-4 px-6 rounded-[20px] text-xs font-black uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-sm ${post.flagged ? 'bg-error text-on-error shadow-lg shadow-error/20' : 'bg-error-container/10 text-error hover:bg-error-container/20'}`}>
                Delete post
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* Pagination Footer */}
      <footer className="mt-16 flex items-center justify-between border-t border-outline-variant/10 pt-10 font-manrope">
        <p className="text-[10px] text-on-surface-variant font-black uppercase tracking-[0.2em] opacity-60">Showing 1-10 of 1,284 discussions</p>
        <div className="flex items-center gap-3">
          <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-surface-container hover:bg-surface-container-high transition-all text-on-surface-variant group">
            <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">chevron_left</span>
          </button>
          <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-primary text-on-primary font-black shadow-xl shadow-primary/20 scale-110">1</button>
          <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-surface-container hover:bg-surface-container-high transition-all text-on-surface-variant font-black">2</button>
          <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-surface-container hover:bg-surface-container-high transition-all text-on-surface-variant font-black">3</button>
          <span className="px-2 text-on-surface-variant font-black opacity-30 tracking-[0.3em]">...</span>
          <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-surface-container hover:bg-surface-container-high transition-all text-on-surface-variant font-black">129</button>
          <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-surface-container hover:bg-surface-container-high transition-all text-on-surface-variant group">
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">chevron_right</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
