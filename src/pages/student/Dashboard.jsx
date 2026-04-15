import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from "react";
import { getRecords, getSPI } from "../../services/api";
import { useUser } from '../../context/UserContext';

export default function Dashboard() {
  const { user } = useUser();
  const [records, setRecords] = useState([]);
  const [spi, setSpi] = useState(0);
  const [breakdown, setBreakdown] = useState({ academics: 0, dsa: 0, projects: 0, certifications: 0, hackathons: 0, research: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return;
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [recordsRes, spiRes] = await Promise.all([
          getRecords(user.id),
          getSPI(user.id),
        ]);
        setRecords(recordsRes?.data || []);
        setSpi(Number(spiRes?.data?.spi || 0));
        setBreakdown(spiRes?.data?.breakdown || { academics: 0, dsa: 0, projects: 0, certifications: 0, hackathons: 0, research: 0 });
      } catch (error) {
        setRecords([]);
        setSpi(0);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [user?.id]);

  const verifiedRecords = useMemo(
    () => records.filter((record) => record.status === "verified"),
    [records],
  );

  const typeCounts = useMemo(
    () =>
      records.reduce((acc, record) => {
        acc[record.type] = (acc[record.type] || 0) + 1;
        return acc;
      }, {}),
    [records],
  );

  const trajectory = useMemo(() => {
    const sorted = [...verifiedRecords].sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
    const size = Math.min(sorted.length, 5);
    if (size === 0) {
      return [];
    }

    return sorted.slice(-size).map((record, index) => {
      const ratio = ((index + 1) / size) * 100;
      return {
        sem: `PT ${index + 1}`,
        score: (ratio / 10).toFixed(2),
        height: `${Math.max(20, ratio)}%`,
      };
    });
  }, [verifiedRecords]);

  return (
    <section className="p-12 space-y-10">
      {/* Hero Indexing Section */}
      <div className="space-y-2">
        <h1 className="text-5xl font-extrabold text-primary-dim tracking-tighter">Student Portfolio</h1>
        <p className="text-on-surface-variant font-medium text-lg max-w-2xl">A curated overview of your academic trajectory and professional milestones.</p>
      </div>

      {/* Primary Metrics Row */}
      {isLoading ? (
        <div className="bg-surface-container-lowest p-8 rounded-xl text-center text-on-surface-variant font-medium">
          Loading dashboard data...
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-lowest p-8 rounded-xl relative overflow-hidden group border-b-2 border-primary">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl">analytics</span>
          </div>
          <p className="text-sm font-bold text-on-surface-variant uppercase tracking-widest mb-1">SPI Score</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-4xl font-extrabold text-primary">{spi.toFixed(2)}</h3>
            <span className="text-sm font-bold text-primary/60">/ 10.0</span>
          </div>
          <div className="mt-4 w-full h-1 bg-surface-container-high rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: `${Math.min(100, spi * 10)}%` }} />
          </div>
        </div>

        <div className="bg-surface-container-low p-8 rounded-xl relative overflow-hidden group">
          <p className="text-sm font-bold text-on-secondary-container uppercase tracking-widest mb-1">System Mode</p>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">auto_awesome</span>
            <h3 className="text-2xl font-bold text-on-background">Default Analytic</h3>
          </div>
          <p className="mt-2 text-xs text-on-surface-variant font-medium">Auto-calculating SPI based on 5th Sem weighted records.</p>
        </div>

        <div className="bg-surface-container-low p-8 rounded-xl relative overflow-hidden group">
          <p className="text-sm font-bold text-on-secondary-container uppercase tracking-widest mb-1">Total Records</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-4xl font-bold text-on-background">{records.length}</h3>
            <span className="text-sm font-bold text-on-surface-variant">Validated</span>
          </div>
          <div className="flex -space-x-2 mt-4">
            <div className="w-8 h-8 rounded-full border-2 border-surface bg-primary-container flex items-center justify-center text-[10px] font-bold">PDF</div>
            <div className="w-8 h-8 rounded-full border-2 border-surface bg-tertiary-container flex items-center justify-center text-[10px] font-bold">CSV</div>
            <div className="w-8 h-8 rounded-full border-2 border-surface bg-secondary-container flex items-center justify-center text-[10px] font-bold">IMG</div>
          </div>
        </div>
      </div>
      )}

      {/* Detailed Performance Grid (Bento Style) */}
      <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 auto-rows-[180px]">
        {/* Academics */}
        <div className="md:col-span-3 lg:col-span-4 bg-surface-container-lowest p-6 rounded-xl flex flex-col justify-between hover:bg-surface-container-low transition-colors duration-300">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 bg-primary-container rounded-lg flex items-center justify-center text-primary">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
            </div>
            <span className="text-xs font-bold text-primary bg-primary-fixed px-2 py-1 rounded-full">
              {Math.round((Number(breakdown.A || 0) * 100))}%
            </span>
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Academics</p>
            <h4 className="text-xl font-bold">{(Number(breakdown.A || 0) * 100).toFixed(2)} Score</h4>
          </div>
        </div>

        {/* DSA */}
        <div className="md:col-span-3 lg:col-span-4 bg-surface-container-lowest p-6 rounded-xl flex flex-col justify-between hover:bg-surface-container-low transition-colors duration-300">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 bg-secondary-container rounded-lg flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>code</span>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">DSA &amp; Algorithms</p>
            <h4 className="text-xl font-bold">{(Number(breakdown.D || 0) * 100).toFixed(2)} Score</h4>
          </div>
        </div>

        {/* Projects */}
        <div className="md:col-span-6 lg:col-span-4 bg-primary p-6 rounded-xl flex flex-col justify-between text-on-primary">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-white">rocket_launch</span>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-white/70 uppercase tracking-wider">Active Projects</p>
            <h4 className="text-xl font-bold">{typeCounts.projects || 0} Records</h4>
          </div>
        </div>

        {/* Certifications */}
        <div className="md:col-span-3 lg:col-span-3 bg-surface-container-lowest p-6 rounded-xl flex flex-col justify-between hover:bg-surface-container-low transition-colors duration-300">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 bg-tertiary-container rounded-lg flex items-center justify-center text-tertiary">
              <span className="material-symbols-outlined">verified</span>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Certifications</p>
            <h4 className="text-xl font-bold">{typeCounts.certifications || 0} Records</h4>
          </div>
        </div>

        {/* Hackathons */}
        <div className="md:col-span-3 lg:col-span-3 bg-surface-container-lowest p-6 rounded-xl flex flex-col justify-between hover:bg-surface-container-low transition-colors duration-300">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 bg-error-container/20 rounded-lg flex items-center justify-center text-error">
              <span className="material-symbols-outlined">emoji_events</span>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Hackathons</p>
            <h4 className="text-xl font-bold">{typeCounts.hackathons || 0} Records</h4>
          </div>
        </div>

        {/* Research */}
        <div className="md:col-span-6 lg:col-span-6 bg-surface-container-lowest p-6 rounded-xl flex flex-col justify-between hover:bg-surface-container-low transition-colors duration-300 border-2 border-dashed border-outline-variant/30">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 bg-surface-variant rounded-lg flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined">science</span>
            </div>
            <div className="flex items-center gap-1 text-primary">
              <span className="text-xs font-bold">Reviewing</span>
              <span className="material-symbols-outlined text-sm">schedule</span>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Research Papers</p>
            <h4 className="text-xl font-bold">{typeCounts.research || 0} Records</h4>
          </div>
        </div>
      </div>

      {/* Contextual Performance Graph */}
      <div className="bg-surface-container-lowest rounded-2xl overflow-hidden p-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">SPI Growth Trajectory</h3>
            <p className="text-on-surface-variant text-sm">Historical semester-wise performance comparison</p>
          </div>
          <Link to="/student/spi" className="flex items-center gap-2 text-sm font-bold text-primary hover:underline">
            Detailed Analysis <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
        <div className="h-64 flex items-end gap-4 w-full">
          {trajectory.map((item, i) => {
            const isLast = i === trajectory.length - 1;
            return (
              <div key={item.sem} className="flex-1 rounded-t-lg relative group" style={{ height: item.height }}>
                <div className={`absolute inset-x-0 bottom-0 rounded-t-lg transition-colors h-full ${
                  isLast ? 'bg-primary' : 'bg-primary/20 group-hover:bg-primary/40'
                }`} />
                <span className={`absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-bold text-primary ${
                  isLast ? '' : 'opacity-0 group-hover:opacity-100 transition-opacity'
                }`}>
                  {item.score}
                </span>
                <div className={`absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold ${
                  isLast ? 'text-primary' : 'text-on-surface-variant'
                }`}>
                  {item.sem}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
