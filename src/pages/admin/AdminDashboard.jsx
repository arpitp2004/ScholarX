import { useEffect, useMemo, useState } from "react";
import { getAdminRecords } from "../../services/api";

const toTimeAgo = (dateValue) => {
  const diffMs = Date.now() - new Date(dateValue).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 60) return `${Math.max(mins, 1)} mins ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hours ago`;
  return `${Math.floor(hours / 24)} days ago`;
};

export default function AdminDashboard() {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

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

  const uniqueUsers = useMemo(
    () => new Set(records.map((record) => record.userId)).size,
    [records],
  );

  const pendingCount = useMemo(
    () => records.filter((record) => record.status === "pending").length,
    [records],
  );

  const approvedCount = useMemo(
    () => records.filter((record) => record.status === "verified").length,
    [records],
  );

  const uploadBars = useMemo(() => {
    const byDay = new Map();
    records.forEach((record) => {
      const day = new Date(record.createdAt).toISOString().slice(0, 10);
      byDay.set(day, (byDay.get(day) || 0) + 1);
    });

    const values = Array.from(byDay.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-7)
      .map(([, count]) => count);

    const max = Math.max(...values, 1);
    return values.map((value) => Math.max(20, Math.round((value / max) * 100)));
  }, [records]);

  const categories = useMemo(() => {
    const counts = records.reduce((acc, record) => {
      acc[record.type] = (acc[record.type] || 0) + 1;
      return acc;
    }, {});

    const total = records.length || 1;
    return Object.entries(counts).map(([label, count]) => ({
      label,
      value: `${Math.round((count / total) * 100)}%`,
    }));
  }, [records]);

  const recentRecords = useMemo(
    () =>
      [...records]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 3),
    [records],
  );

  return (
    <div className="p-8">
      <div className="mb-10">
        <h1 className="text-[3.5rem] font-extrabold text-[#1A365D] dark:text-blue-100 leading-tight tracking-tighter">
          Curator&apos;s Dashboard
        </h1>
        <p className="text-on-surface-variant text-lg max-w-2xl mt-2 leading-relaxed">
          Overview driven by backend records.
        </p>
      </div>

      {isLoading ? (
        <div className="bg-surface-container-lowest p-8 rounded-3xl text-on-surface-variant">
          Loading dashboard...
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[
              { label: "Total Users", value: uniqueUsers },
              { label: "Total Records", value: records.length },
              { label: "Pending", value: pendingCount },
              { label: "Approved", value: approvedCount },
            ].map((metric) => (
              <div key={metric.label} className="bg-surface-container-lowest p-6 rounded-full shadow-sm">
                <div className="text-on-surface-variant text-xs font-medium uppercase tracking-widest px-4">{metric.label}</div>
                <div className="text-3xl font-bold text-[#1A365D] dark:text-blue-100 mt-1 px-4">{metric.value}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-surface-container-lowest rounded-[48px] p-10 shadow-sm">
              <h2 className="text-xl font-bold text-[#1A365D] dark:text-blue-100 px-2 mb-6">Upload Velocity</h2>
              <div className="h-64 flex items-end gap-2 px-4">
                {uploadBars.map((height, index) => (
                  <div key={index} className="flex-1 bg-primary-container/60 rounded-t-full" style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-[48px] p-10 shadow-sm">
              <h2 className="text-xl font-bold text-[#1A365D] dark:text-blue-100 mb-8 px-2">Record Categories</h2>
              <div className="space-y-6 px-2">
                {categories.length === 0 ? (
                  <p className="text-on-surface-variant text-sm">No categories available.</p>
                ) : (
                  categories.map((cat) => (
                    <div key={cat.label} className="space-y-2">
                      <div className="flex justify-between text-xs font-bold text-on-surface">
                        <span>{cat.label}</span>
                        <span>{cat.value}</span>
                      </div>
                      <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: cat.value }} />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-bold text-[#1A365D] dark:text-blue-100 mb-6">Recent Curations</h2>
            <div className="space-y-4">
              {recentRecords.length === 0 ? (
                <div className="bg-surface-container-lowest p-6 rounded-3xl text-on-surface-variant">No recent records.</div>
              ) : (
                recentRecords.map((item) => (
                  <div key={item.id} className="flex items-center gap-6 p-5 bg-surface-container-lowest rounded-full">
                    <div className="w-14 h-14 rounded-full bg-surface-container flex items-center justify-center font-bold text-primary">
                      {String(item.userId).slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider mb-0.5 text-primary">{item.type}</div>
                      <h3 className="font-bold text-[#1A365D] dark:text-blue-100">{item.title}</h3>
                      <div className="flex items-center gap-3 mt-1 text-xs text-on-surface-variant">
                        <span>User {item.userId}</span>
                        <span className="w-1 h-1 bg-outline-variant rounded-full" />
                        <span>{toTimeAgo(item.createdAt)}</span>
                      </div>
                    </div>
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase bg-primary-container text-on-primary-container">
                      {item.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
