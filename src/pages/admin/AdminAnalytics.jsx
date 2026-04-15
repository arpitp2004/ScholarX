import { useEffect, useMemo, useState } from "react";
import { getAdminRecords } from "../../services/api";

export default function AdminAnalytics() {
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

  const avgScore = useMemo(() => {
    if (!records.length) return 0;
    const verifiedRatio = records.filter((item) => item.status === "verified").length / records.length;
    return Number((verifiedRatio * 10).toFixed(2));
  }, [records]);

  const statusCounts = useMemo(
    () =>
      records.reduce(
        (acc, record) => {
          acc[record.status] = (acc[record.status] || 0) + 1;
          return acc;
        },
        { pending: 0, verified: 0, rejected: 0 },
      ),
    [records],
  );

  const monthlyBars = useMemo(() => {
    const monthCounts = new Map();
    records.forEach((record) => {
      const month = new Date(record.createdAt).toLocaleString("en-US", { month: "short" });
      monthCounts.set(month, (monthCounts.get(month) || 0) + 1);
    });
    const rows = Array.from(monthCounts.entries()).slice(-7);
    const max = Math.max(...rows.map(([, v]) => v), 1);
    return rows.map(([month, value]) => ({ month, height: Math.round((value / max) * 100), value }));
  }, [records]);

  const typeDistribution = useMemo(() => {
    const counts = records.reduce((acc, record) => {
      acc[record.type] = (acc[record.type] || 0) + 1;
      return acc;
    }, {});

    const total = records.length || 1;
    return Object.entries(counts).map(([label, count]) => ({
      label,
      val: `${Math.round((count / total) * 100)}%`,
    }));
  }, [records]);

  return (
    <div className="p-12 max-w-7xl mx-auto">
      <header className="mb-12">
        <h1 className="text-5xl font-extrabold tracking-tight text-on-surface mb-2 leading-none">Performance Index</h1>
        <p className="text-on-surface-variant text-lg max-w-2xl font-medium tracking-tight">
          Analytics generated from backend record data only.
        </p>
      </header>

      {isLoading ? (
        <div className="bg-surface-container-lowest p-10 rounded-3xl text-on-surface-variant">
          Loading analytics...
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-surface-container-lowest p-10 rounded-3xl">
              <span className="text-on-surface-variant text-[10px] font-black uppercase tracking-[0.3em] block mb-3 opacity-60">Avg Institutional SPI</span>
              <div className="text-5xl font-black text-primary flex items-baseline gap-2 tracking-tighter">
                {avgScore}
                <span className="text-sm font-bold text-on-surface-variant/40">/ 10.0</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-10 rounded-3xl">
              <span className="text-on-surface-variant text-[10px] font-black uppercase tracking-[0.3em] block mb-3 opacity-60">Total Active Users</span>
              <div className="text-5xl font-black text-primary tracking-tighter">
                {new Set(records.map((r) => r.userId)).size}
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary to-primary-dim p-10 rounded-3xl text-on-primary">
              <span className="text-primary-fixed/60 text-[10px] font-black uppercase tracking-[0.3em] block mb-3">Quarterly Growth</span>
              <div className="text-6xl font-black tracking-tighter tabular-nums">
                {records.length ? `+${Math.round((statusCounts.verified / records.length) * 100)}%` : "+0%"}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-10 rounded-[48px]">
              <h3 className="text-2xl font-black text-on-surface tracking-tighter mb-6">Record Upload Velocity</h3>
              <div className="h-72 relative flex items-end justify-between gap-3 border-b-2 border-surface-container-high pb-6">
                {monthlyBars.map((bar) => (
                  <div key={bar.month} className="flex-1 bg-primary-container/60 rounded-2xl" style={{ height: `${Math.max(bar.height, 10)}%` }} />
                ))}
              </div>
              <div className="flex justify-between mt-6 px-4">
                {monthlyBars.map((bar) => (
                  <span key={bar.month} className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-60">
                    {bar.month}
                  </span>
                ))}
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest p-10 rounded-[48px]">
              <h3 className="text-2xl font-black text-on-surface tracking-tighter mb-6">Distribution</h3>
              <div className="space-y-5 px-4">
                {typeDistribution.length === 0 ? (
                  <p className="text-on-surface-variant text-sm">No distribution available.</p>
                ) : (
                  typeDistribution.map((row) => (
                    <div key={row.label} className="flex items-center justify-between">
                      <span className="text-sm font-bold text-on-surface-variant">{row.label}</span>
                      <span className="text-sm font-black text-on-surface">{row.val}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="mt-12 bg-surface-container-lowest p-10 rounded-[48px]">
            <h3 className="text-2xl font-black text-on-surface tracking-tighter mb-6">Verification Efficiency</h3>
            <div className="space-y-4">
              {[
                { tag: "Verified", value: statusCounts.verified, color: "bg-primary" },
                { tag: "Rejected", value: statusCounts.rejected, color: "bg-error-container" },
                { tag: "Pending", value: statusCounts.pending, color: "bg-surface-container-high" },
              ].map((bar) => (
                <div key={bar.tag} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black text-on-surface-variant uppercase tracking-widest opacity-60">
                    <span>{bar.tag}</span>
                    <span className="text-primary">{bar.value}</span>
                  </div>
                  <div className="h-5 w-full rounded-full overflow-hidden bg-surface-container-low/50">
                    <div
                      className={`h-full ${bar.color}`}
                      style={{
                        width: `${records.length ? Math.round((bar.value / records.length) * 100) : 0}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
