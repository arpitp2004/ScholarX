import { useEffect, useMemo, useState } from "react";
import { getAdminRecords } from "../../services/api";

export default function AdminDiscussion() {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showFlaggedOnly, setShowFlaggedOnly] = useState(false);

  useEffect(() => {
    const loadRecords = async () => {
      setIsLoading(true);
      try {
        const response = await getAdminRecords();
        setRecords(response?.data || []);
      } catch (error) {
        setRecords([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadRecords();
  }, []);

  const discussionFeed = useMemo(() => {
    const sorted = [...records].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
    return sorted.map((record) => ({
      id: record.id,
      author: `User ${record.userId}`,
      handle: new Date(record.createdAt).toLocaleString(),
      content: `Record "${record.title}" submitted under ${record.type}.`,
      flagged: record.status === "rejected",
      status: record.status,
    }));
  }, [records]);

  const filteredFeed = showFlaggedOnly
    ? discussionFeed.filter((item) => item.flagged)
    : discussionFeed;

  return (
    <div className="p-12 max-w-7xl mx-auto">
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3">
          <p className="text-primary font-black tracking-[0.3em] text-[10px] uppercase opacity-70">Curated Feed</p>
          <h2 className="text-display-lg text-5xl font-black tracking-tighter text-on-surface leading-tight">Discussion Control</h2>
          <p className="text-on-surface-variant max-w-lg leading-relaxed font-bold tracking-tight opacity-80">
            Moderation feed generated from backend records only.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-surface-container-low/50 px-8 py-6 rounded-[32px]">
            <p className="text-[10px] font-black uppercase text-on-surface-variant/50 tracking-widest mb-1">Active Posts</p>
            <p className="text-3xl font-black text-on-surface tracking-tighter tabular-nums">{discussionFeed.length}</p>
          </div>
          <div className="bg-error-container/10 px-8 py-6 rounded-[32px] border border-error/5">
            <p className="text-[10px] font-black uppercase text-error/60 tracking-widest mb-1">Reports</p>
            <p className="text-3xl font-black text-error tracking-tighter tabular-nums">
              {discussionFeed.filter((item) => item.flagged).length}
            </p>
          </div>
        </div>
      </header>

      <section className="space-y-6">
        <div className="flex items-center justify-between mb-10 px-2">
          <div className="flex gap-3 bg-surface-container-low p-1.5 rounded-full">
            <button
              type="button"
              onClick={() => setShowFlaggedOnly(false)}
              className={`px-6 py-2 rounded-full text-xs font-black transition-colors ${
                !showFlaggedOnly ? "bg-primary text-on-primary" : "text-on-surface-variant/60 hover:text-on-surface"
              }`}
            >
              All Posts
            </button>
            <button
              type="button"
              onClick={() => setShowFlaggedOnly(true)}
              className={`px-6 py-2 rounded-full text-xs font-black transition-colors ${
                showFlaggedOnly ? "bg-primary text-on-primary" : "text-on-surface-variant/60 hover:text-on-surface"
              }`}
            >
              Flagged
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="p-8 rounded-[48px] bg-surface-container-lowest border border-outline-variant/10 text-on-surface-variant">
            Loading posts...
          </div>
        ) : filteredFeed.length === 0 ? (
          <div className="p-8 rounded-[48px] bg-surface-container-lowest border border-outline-variant/10 text-on-surface-variant">
            No posts available.
          </div>
        ) : (
          filteredFeed.map((post) => (
            <div
              key={post.id}
              className={`group p-8 rounded-[48px] transition-all duration-500 flex flex-col md:flex-row gap-10 items-start relative border ${
                post.flagged ? "bg-error-container/5 border-error/10" : "bg-surface-container-lowest border-outline-variant/10"
              }`}
            >
              <div className="w-16 h-16 rounded-[24px] bg-surface-container flex items-center justify-center text-primary font-bold">
                {String(post.author).slice(5, 7)}
              </div>
              <div className="flex-1 space-y-4 pt-1">
                <div className="flex items-center gap-4">
                  <h3 className={`font-black text-xl tracking-tight ${post.flagged ? "text-error" : "text-on-surface"}`}>{post.author}</h3>
                  <span className="w-1.5 h-1.5 rounded-full bg-surface-dim" />
                  <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant/60">{post.handle}</span>
                </div>
                <p className="text-lg leading-relaxed font-bold tracking-tight text-on-secondary-container">{post.content}</p>
                <div className="text-xs font-black uppercase tracking-widest text-primary">{post.status}</div>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
