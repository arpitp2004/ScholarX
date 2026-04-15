import { useUser } from '../../context/UserContext';

export default function Forum() {
  const { user } = useUser();

  return (
    <>
      {/* Discussion Canvas */}
      <div className="pt-8 pb-20 px-12 flex gap-8 max-w-screen-2xl mx-auto">
        {/* Left Panel: Categories */}
        <div className="w-1/4 sticky top-32 h-fit">
          <div className="bg-surface-container-low rounded-xl p-6 space-y-6">
            <h3 className="text-lg font-bold text-on-surface tracking-tight">Categories</h3>
            <div className="space-y-2">
              {[
                { icon: "public", label: "General", active: true },
                { icon: "work", label: "Placement", active: false },
                { icon: "code", label: "CSE", active: false },
              ].map((cat) => (
                <button
                  key={cat.label}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors font-medium ${
                    cat.active
                      ? "bg-surface-container-lowest shadow-sm text-primary font-semibold"
                      : "hover:bg-surface-container-highest text-on-surface-variant"
                  }`}
                >
                  <span className={`material-symbols-outlined ${cat.active ? "text-primary" : "text-outline"}`}>
                    {cat.icon}
                  </span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
            <div className="pt-6 border-t border-outline-variant/20">
              <h4 className="text-xs font-bold text-outline uppercase tracking-widest mb-4">Trending Tags</h4>
              <p className="text-xs text-on-surface-variant font-medium italic">
                Forum tags will appear here once the discussion API is connected.
              </p>
            </div>
          </div>
        </div>

        {/* Right Panel: Placeholder Feed */}
        <div className="w-3/4 space-y-8">
          {/* Create Post Input */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm ring-1 ring-outline-variant/10">
            <div className="flex gap-4">
              <div className="h-12 w-12 rounded-full bg-primary-container flex items-center justify-center shrink-0">
                <span className="text-sm font-bold text-primary">
                  {user?.name ? user.name.split(' ').map(n => n[0]).join('') : '?'}
                </span>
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
                  </div>
                  <button className="px-6 py-2 bg-primary text-on-primary font-bold text-sm rounded-lg hover:translate-y-[-1px] active:scale-95 transition-all">Post Discussion</button>
                </div>
              </div>
            </div>
          </div>

          {/* Placeholder State */}
          <div className="bg-surface-container-low/50 border-2 border-dashed border-outline-variant/30 rounded-[48px] p-24 text-center">
            <div className="w-20 h-20 bg-surface-container rounded-3xl flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-4xl text-outline-variant">forum</span>
            </div>
            <h3 className="text-2xl font-bold text-on-surface mb-2">No Discussions Yet</h3>
            <p className="text-on-surface-variant font-medium max-w-md mx-auto">
              The discussion forum is not yet connected to a backend API. Posts, comments, and likes will appear here once the forum service is implemented.
            </p>
            <div className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-surface-container rounded-full text-xs font-bold text-on-surface-variant uppercase tracking-widest">
              <span className="material-symbols-outlined text-sm">engineering</span>
              Feature Pending API Integration
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
