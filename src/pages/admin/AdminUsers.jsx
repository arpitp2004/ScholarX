import { useEffect, useMemo, useState } from "react";
import { getAdminRecords } from "../../services/api";

export default function AdminUsers() {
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

  const users = useMemo(() => {
    const byUser = new Map();
    records.forEach((record) => {
      const current = byUser.get(record.userId) || {
        id: record.userId,
        name: `User ${record.userId}`,
        email: `${record.userId}@scholrx.local`,
        inst: "Institution Unavailable",
        dept: "Department Unavailable",
        role: "Student",
        status: "Active",
      };

      if (record.status === "rejected") {
        current.status = "Flagged";
      }

      byUser.set(record.userId, current);
    });

    return Array.from(byUser.values());
  }, [records]);

  const activeUsers = users.filter((user) => user.status === "Active").length;
  const flaggedUsers = users.filter((user) => user.status === "Flagged").length;

  return (
    <div className="p-12 max-w-7xl mx-auto">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <h2 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2">User Registry</h2>
          <p className="text-on-surface-variant max-w-lg font-medium leading-relaxed">
            Manage academic access and administrative privileges across the ScholrX ecosystem.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {[
          { label: "Total Users", value: users.length },
          { label: "Active Students", value: activeUsers },
          { label: "Flagged Users", value: flaggedUsers },
          { label: "Total Records", value: records.length },
        ].map((stat) => (
          <div key={stat.label} className="bg-surface-container-lowest p-6 rounded-3xl border-b-4 border-primary/10 shadow-sm">
            <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-2">{stat.label}</p>
            <p className="text-3xl font-black text-on-surface tracking-tighter">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-surface-container-lowest rounded-[40px] overflow-hidden shadow-2xl shadow-on-surface/5 border border-outline-variant/10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/50 border-b border-outline-variant/10">
                <th className="px-8 py-6 text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Curator</th>
                <th className="px-6 py-6 text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Institution</th>
                <th className="px-6 py-6 text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Role</th>
                <th className="px-6 py-6 text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em]">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/5">
              {isLoading ? (
                <tr>
                  <td className="px-8 py-8 text-on-surface-variant" colSpan={4}>Loading users...</td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td className="px-8 py-8 text-on-surface-variant" colSpan={4}>No user data available from records.</td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="hover:bg-surface-container-low/30 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-sm font-bold text-primary">
                          {String(user.id).slice(0, 2).toUpperCase()}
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
                      <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-primary-container text-on-primary-container">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${user.status === "Active" ? "bg-emerald-500" : "bg-error"}`} />
                        <span className={`text-xs font-bold ${user.status === "Active" ? "text-on-surface" : "text-error"}`}>{user.status}</span>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
