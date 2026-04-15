export default function Forum() {
  return (
    <>
      {/* Discussion Canvas */}
      <div className="pt-8 pb-20 px-12 flex gap-8 max-w-screen-2xl mx-auto">
        {/* Left Panel: Categories */}
        <div className="w-1/4 sticky top-32 h-fit">
          <div className="bg-surface-container-low rounded-xl p-6 space-y-6">
            <h3 className="text-lg font-bold text-on-surface tracking-tight">Categories</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-3 rounded-lg bg-surface-container-lowest shadow-sm text-primary font-semibold group">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">public</span>
                  <span>General</span>
                </div>
                <span className="bg-primary-container text-on-primary-container text-[10px] px-2 py-0.5 rounded-full">24</span>
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-highest transition-colors text-on-surface-variant font-medium group">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-outline group-hover:text-primary">work</span>
                  <span>Placement</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full border border-outline-variant">12</span>
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-surface-container-highest transition-colors text-on-surface-variant font-medium group">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-outline group-hover:text-primary">code</span>
                  <span>CSE</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full border border-outline-variant">45</span>
              </button>
            </div>
            <div className="pt-6 border-t border-outline-variant/20">
              <h4 className="text-xs font-bold text-outline uppercase tracking-widest mb-4">Trending Tags</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-surface-container text-xs rounded-full text-secondary font-medium hover:bg-primary-container hover:text-primary cursor-pointer transition-colors">#internship2024</span>
                <span className="px-3 py-1 bg-surface-container text-xs rounded-full text-secondary font-medium hover:bg-primary-container hover:text-primary cursor-pointer transition-colors">#python_dev</span>
                <span className="px-3 py-1 bg-surface-container text-xs rounded-full text-secondary font-medium hover:bg-primary-container hover:text-primary cursor-pointer transition-colors">#exam_tips</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Discussion Feed */}
        <div className="w-3/4 space-y-8">
          {/* Create Post Input */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm ring-1 ring-outline-variant/10">
            <div className="flex gap-4">
              <div className="h-12 w-12 rounded-full overflow-hidden shrink-0">
                <img alt="Your avatar" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBld4wZdvkzwzrIwaZif0uOCfvV-CphTRNQsYO4JGLqg3wFkximz4PbSD4jqOrY8R7k1bhoJ3JvbGOm2zdtNWsAWgCh479nq_rzGyzLqZYRL4Un4QxS_fH-Rl8l0DVsnjwGlNvHmY0yIrTfbtO-fWmusj-HtO4xNyz60yDZAj2SkHgG7lyK1o5dwymIcVJpEKbcaQrbpEP_hyYf38tfMA32I7m4bVt8mQ4HRIVcegFT3vtsEjx8tFZeLV1-IoDNxVKIKIaNEUWu14w" />
              </div>
              <div className="flex-1">
                <textarea
                  className="w-full bg-surface-container-high border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary/20 resize-none h-24 placeholder:text-outline-variant"
                  placeholder="Share a resource, ask a question, or start a debate..."
                />
                <div className="flex items-center justify-between mt-4">
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-surface-container-high rounded-lg text-outline transition-colors" title="Add Image">
                      <span className="material-symbols-outlined">image</span>
                    </button>
                    <button className="p-2 hover:bg-surface-container-high rounded-lg text-outline transition-colors" title="Attach File">
                      <span className="material-symbols-outlined">attach_file</span>
                    </button>
                    <button className="p-2 hover:bg-surface-container-high rounded-lg text-outline transition-colors" title="Add Poll">
                      <span className="material-symbols-outlined">poll</span>
                    </button>
                  </div>
                  <button className="px-6 py-2 bg-primary text-on-primary font-bold text-sm rounded-lg hover:translate-y-[-1px] active:scale-95 transition-all">Post Discussion</button>
                </div>
              </div>
            </div>
          </div>

          {/* Feed Items */}
          <div className="space-y-6">
            {/* Post 1 */}
            <article className="bg-surface-container-lowest rounded-xl p-8 shadow-sm ring-1 ring-outline-variant/5">
              <header className="flex justify-between items-start mb-6">
                <div className="flex gap-4">
                  <img alt="Alex Rivera" className="h-12 w-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVwRQd4uvU7BPDR4v53x09gBghPnBV5Jb3dkt1g2KTFIHd2QcPI9hxqjvJ9t_gri65v7PKeKCdF5wXYfSJaDleshoRaUxT4Q6LbutiiSOuhOTnZIf96lDhcQFVIqafeIZS2vzLUf-0lqTTN7iXy0bGmK0YuDgLhg7dUUutUbw8FvPTvycZ4EVp1ItjO4W54s0q_gxxz0TOd6usn9x5LJv5YpOsJvy3447IMtvmX3zEC2qwygIMsdesCKaXmFKuTZfZYtb6LjGvmhk" />
                  <div>
                    <h4 className="font-bold text-on-surface">Alex Rivera</h4>
                    <p className="text-xs text-on-surface-variant font-medium flex items-center gap-1">
                      3 hours ago • <span className="text-primary font-bold">Placement</span>
                    </p>
                  </div>
                </div>
                <button className="text-outline hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">more_horiz</span>
                </button>
              </header>
              <div className="space-y-4">
                <h3 className="text-xl font-bold tracking-tight text-on-surface">Tips for cracking the Google SDE-1 Interview?</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Just received an invitation for the first round. I've been grinding LeetCode but I'm worried about the system design portion for entry-level roles. Has anyone here gone through the process recently? Would love some curated resources.
                </p>
                <div className="flex items-center gap-6 pt-4 border-t border-outline-variant/10">
                  <button className="flex items-center gap-2 text-outline hover:text-primary transition-colors font-medium text-sm">
                    <span className="material-symbols-outlined">thumb_up</span> 42
                  </button>
                  <button className="flex items-center gap-2 text-outline hover:text-secondary transition-colors font-medium text-sm">
                    <span className="material-symbols-outlined">comment</span> 18
                  </button>
                  <button className="flex items-center gap-2 text-outline hover:text-secondary transition-colors font-medium text-sm">
                    <span className="material-symbols-outlined">share</span>
                  </button>
                </div>
              </div>
              {/* Nested Comments */}
              <div className="mt-8 space-y-4">
                <div className="flex gap-4 bg-surface-container-low p-4 rounded-xl">
                  <img alt="Sarah Chen" className="h-8 w-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlhrT668YejOVhQO-xc5aei7hP1dnBZzdQtRkudiALX9g2uq_XwhmO1KVuKhTcfAFiMLovHVsbtMH3JJdEbk8AFu6-yH6rHCR_FKWeGtztGJbBNWsgXe7QMEpkF4yPAXmC1NluEJiw9LVvokGPAc0UYwAVPwZKOnHm36DrU3FBb8dK2xZHEOsgRuwxdHbtkAsTDL159oNa-YfqOi-N6utOwclVK8l_0RcLLr3sObfEwVGMGKAoaMl774tfxeX3PbJ-I3WaDk4-11c" />
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <h5 className="text-sm font-bold">Sarah Chen</h5>
                      <span className="text-[10px] text-outline font-semibold">1h ago</span>
                    </div>
                    <p className="text-sm text-on-surface-variant">Focus on BFS/DFS and dynamic programming. For SDE-1, they usually focus more on clean code than complex system design. Good luck!</p>
                  </div>
                </div>
                {/* Comment Input */}
                <div className="flex gap-4 items-center pt-2">
                  <img alt="Your avatar" className="h-8 w-8 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfmFlQl5EH2cTCag7zCicK7gjNpYMEDdanXoWoKPFEYMdZLe73S5EXzh3TUpqbubI7i1dU44jGYuZs3T5dHHHvQ63ZYNYk5s1kC07YeoD-RpZ6nAMbVDdLxvPDdBd27qK-hFnbSc4OIFt47BWK3hfbhDEB3h3rWtjwP01Wtg7roS-tghl3xH92Lpb-1VTDp5lgYOzRrI_Q-4MUrNNAl8njDtTi00X_X4eiQ0I-teOyx8Uc-Io2-FASXVFORoYB5llh5AazrYefjZA" />
                  <div className="flex-1 relative">
                    <input className="w-full bg-surface-container-high border-none rounded-full px-4 py-2 text-sm focus:ring-1 focus:ring-primary/40" placeholder="Add a comment..." type="text" />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 text-primary font-bold text-xs">Reply</button>
                  </div>
                </div>
              </div>
            </article>

            {/* Post 2 */}
            <article className="bg-surface-container-lowest rounded-xl p-8 shadow-sm ring-1 ring-outline-variant/5">
              <header className="flex justify-between items-start mb-6">
                <div className="flex gap-4">
                  <div className="h-12 w-12 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary-container font-bold">JD</div>
                  <div>
                    <h4 className="font-bold text-on-surface">James Dalton</h4>
                    <p className="text-xs text-on-surface-variant font-medium flex items-center gap-1">
                      8 hours ago • <span className="text-primary font-bold">CSE</span>
                    </p>
                  </div>
                </div>
                <button className="text-outline hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">more_horiz</span>
                </button>
              </header>
              <div className="space-y-4">
                <h3 className="text-xl font-bold tracking-tight text-on-surface">Operating Systems: Why Semaphores Still Matter</h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Thinking about our lecture today. While modern languages have high-level concurrency primitives, understanding the underlying semaphore logic is vital for systems programming. I've written a small blog post with visual examples. Check it out.
                </p>
                <div className="rounded-xl overflow-hidden ring-1 ring-outline-variant/10">
                  <img alt="Code Visualization" className="w-full h-48 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD766Cvy1O5fLMYtevAPER0HWxFn-Xe5_gNTJ2SkUZvMwvIBd7QGEQmCXjLymiaq-txYKyqbyz7triovCP2sLcZttreC2l01v-ogb1-b7PELYzHKyDISfT-RjVQDVi-ZK_yq8dNiSAPRB8vlR64eAjD3SXEnMMeP152gWlfRnXcFiZbzvE7iBBw2ILafjdcWpwvv_zh-rJevmGBBIunLHLHOdflTnafiqKH21R6HQOwIjhskhu5Cif9NgEGnAl2akExlKZlROWrPro" />
                </div>
                <div className="flex items-center gap-6 pt-4 border-t border-outline-variant/10">
                  <button className="flex items-center gap-2 text-outline hover:text-primary transition-colors font-medium text-sm">
                    <span className="material-symbols-outlined">thumb_up</span> 128
                  </button>
                  <button className="flex items-center gap-2 text-outline hover:text-secondary transition-colors font-medium text-sm">
                    <span className="material-symbols-outlined">comment</span> 5
                  </button>
                  <button className="flex items-center gap-2 text-outline hover:text-secondary transition-colors font-medium text-sm">
                    <span className="material-symbols-outlined">share</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* FAB */}
      <button className="fixed bottom-10 right-10 h-16 w-16 rounded-full bg-primary text-on-primary shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group z-50">
        <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
        <span className="absolute right-full mr-4 px-3 py-1 bg-on-surface text-surface text-xs font-bold rounded-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">New Thread</span>
      </button>
    </>
  );
}
