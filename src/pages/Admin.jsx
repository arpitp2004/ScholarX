import { useEffect, useMemo, useState } from "react";
import { getAdminRecords } from "../services/api";

export default function Admin() {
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

  const pendingRecords = useMemo(
    () => records.filter((record) => record.status === "pending"),
    [records],
  );

  const verifiedToday = useMemo(() => {
    const today = new Date().toDateString();
    return records.filter(
      (record) =>
        record.status === "verified" &&
        new Date(record.createdAt).toDateString() === today,
    ).length;
  }, [records]);

  return (
    <div className="p-12">
      {/* Header Section */}
      <header className="mb-12 flex justify-between items-end">
        <div>
          <span className="text-primary font-headline font-bold uppercase tracking-widest text-xs">Administrative Control</span>
          <h2 className="text-5xl font-headline font-extrabold text-on-surface tracking-tighter mt-2">Verify Records</h2>
          <p className="text-on-surface-variant mt-4 text-lg max-w-xl leading-relaxed">
            Review and validate academic credentials. Authenticated uploads require manual verification against institutional registries.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-surface-container-low px-6 py-4 rounded-xl text-center">
            <span className="block text-2xl font-headline font-bold text-primary">
              {pendingRecords.length}
            </span>
            <span className="text-[10px] font-bold uppercase text-on-surface-variant tracking-widest">Pending</span>
          </div>
          <div className="bg-surface-container-low px-6 py-4 rounded-xl text-center">
            <span className="block text-2xl font-headline font-bold text-on-secondary-container">
              {verifiedToday}
            </span>
            <span className="text-[10px] font-bold uppercase text-on-surface-variant tracking-widest">Verified Today</span>
          </div>
        </div>
      </header>

      {/* Verification Queue */}
      <div className="grid grid-cols-1 gap-6">
        {isLoading ? (
          <div className="bg-surface-container-lowest rounded-xl p-8 text-center text-on-surface-variant">
            Loading queue...
          </div>
        ) : pendingRecords.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-xl p-8 text-center text-on-surface-variant">
            No pending records.
          </div>
        ) : (
          pendingRecords.slice(0, 3).map((record) => (
            <div
              key={record.id}
              className="bg-surface-container-lowest rounded-xl p-8 flex flex-col md:flex-row items-center gap-8 transition-all hover:shadow-2xl hover:shadow-on-surface/5 group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-20 h-20 rounded-full bg-surface-container shrink-0 flex items-center justify-center text-primary font-bold text-xl">
                {String(record.userId).slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-xl font-headline font-bold text-on-surface">{record.title}</h3>
                  <span className="bg-secondary-container text-on-secondary-container text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                    {record.status}
                  </span>
                </div>
                <p className="text-sm text-on-surface-variant font-medium">
                  User ID: {record.userId}
                </p>
                <div className="mt-4 flex gap-6">
                  <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                    <span className="material-symbols-outlined text-sm">calendar_today</span>
                    {new Date(record.createdAt).toLocaleString()}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                    <span className="material-symbols-outlined text-sm">description</span>
                    {record.type}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 items-center">
                <button className="bg-surface-container-high text-on-secondary-container px-5 py-3 rounded-lg text-sm font-semibold flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg">visibility</span>
                  View file
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer Pagination */}
      <footer className="mt-12 flex justify-between items-center text-on-surface-variant text-sm font-medium">
        <div>Showing up to 3 of {pendingRecords.length} pending records</div>
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-surface-container-high transition-colors">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button className="w-10 h-10 rounded-lg bg-primary text-on-primary flex items-center justify-center font-bold">1</button>
          <button className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-surface-container-high transition-colors">2</button>
          <button className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-surface-container-high transition-colors">3</button>
          <button className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-surface-container-high transition-colors">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
