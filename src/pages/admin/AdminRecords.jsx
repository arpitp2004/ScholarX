import { useEffect, useMemo, useState } from "react";
import { getAdminRecords, updateRecordStatus } from "../../services/api";

const STATUS_FILTERS = ["all", "pending", "verified", "rejected"];

export default function AdminRecords() {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [updatingRecordId, setUpdatingRecordId] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  const fetchAdminRecords = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await getAdminRecords();
      setRecords(response?.data || []);
    } catch (error) {
      setErrorMessage(error.message || "Failed to fetch records.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminRecords();
  }, []);

  const handleStatusUpdate = async (recordId, status) => {
    let reason = "";

    if (status === "rejected") {
      reason = window.prompt("Enter rejection reason (optional):", "") || "";
    }

    setActionMessage("");
    setUpdatingRecordId(recordId);

    const previousRecords = records;
    setRecords((currentRecords) =>
      currentRecords.map((record) =>
        record.id === recordId
          ? {
              ...record,
              status,
              data:
                status === "rejected"
                  ? { ...record.data, rejectionReason: reason || record.data?.rejectionReason }
                  : (() => {
                      const { rejectionReason, ...restData } = record.data || {};
                      return restData;
                    })(),
            }
          : record,
      ),
    );

    try {
      await updateRecordStatus(recordId, { status, reason });
      setActionMessage(`Record marked as ${status}.`);
      await fetchAdminRecords();
    } catch (error) {
      setRecords(previousRecords);
      setActionMessage(error.message || "Failed to update record status.");
    } finally {
      setUpdatingRecordId("");
    }
  };

  const filteredRecords = useMemo(() => {
    if (activeFilter === "all") {
      return records;
    }

    return records.filter((record) => record.status === activeFilter);
  }, [records, activeFilter]);

  return (
    <div className="p-12 max-w-7xl mx-auto">
      <header className="mb-10">
        <h2 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2">Academic Repository</h2>
        <p className="text-on-surface-variant max-w-lg font-medium leading-relaxed">
          Comprehensive database of all verified student records and archived transcripts.
        </p>
      </header>

      <div className="mb-6 flex flex-wrap gap-3">
        {STATUS_FILTERS.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setActiveFilter(status)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              activeFilter === status
                ? "bg-primary text-on-primary"
                : "bg-surface-container text-on-surface-variant hover:text-on-surface"
            }`}
          >
            {status.toUpperCase()}
          </button>
        ))}
      </div>
      {actionMessage ? (
        <p className="mb-4 text-sm font-medium text-on-surface-variant">{actionMessage}</p>
      ) : null}

      {isLoading ? (
        <div className="bg-surface-container-low/50 border-2 border-dashed border-outline-variant/30 rounded-[48px] p-24 text-center">
          <p className="text-on-surface-variant font-medium">Loading records...</p>
        </div>
      ) : errorMessage ? (
        <div className="bg-surface-container-low/50 border-2 border-dashed border-outline-variant/30 rounded-[48px] p-24 text-center">
          <p className="text-red-600 font-medium">{errorMessage}</p>
        </div>
      ) : filteredRecords.length === 0 ? (
        <div className="bg-surface-container-low/50 border-2 border-dashed border-outline-variant/30 rounded-[48px] p-24 text-center">
          <div className="w-20 h-20 bg-surface-container rounded-3xl flex items-center justify-center mx-auto mb-6">
            <span className="material-symbols-outlined text-4xl text-outline-variant">inventory</span>
          </div>
          <h3 className="text-2xl font-bold text-on-surface mb-2">No Records Found</h3>
          <p className="text-on-surface-variant font-medium">
            No {activeFilter === "all" ? "" : activeFilter} records are available.
          </p>
        </div>
      ) : (
        <div className="bg-surface-container-low rounded-xl overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-surface-container-highest">
                <th className="px-8 py-5 text-left text-xs font-extrabold uppercase tracking-widest text-on-surface-variant">
                  Title
                </th>
                <th className="px-8 py-5 text-left text-xs font-extrabold uppercase tracking-widest text-on-surface-variant">
                  User ID
                </th>
                <th className="px-8 py-5 text-left text-xs font-extrabold uppercase tracking-widest text-on-surface-variant">
                  Type
                </th>
                <th className="px-8 py-5 text-left text-xs font-extrabold uppercase tracking-widest text-on-surface-variant">
                  Status
                </th>
                <th className="px-8 py-5 text-left text-xs font-extrabold uppercase tracking-widest text-on-surface-variant">
                  Created
                </th>
                <th className="px-8 py-5 text-left text-xs font-extrabold uppercase tracking-widest text-on-surface-variant">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {filteredRecords.map((record) => (
                <tr
                  key={record.id}
                  className="bg-surface-container-lowest hover:bg-surface-bright transition-colors"
                >
                  <td className="px-8 py-6 text-sm font-semibold text-on-surface">{record.title}</td>
                  <td className="px-8 py-6 text-sm text-on-surface-variant">{record.userId}</td>
                  <td className="px-8 py-6 text-sm text-on-surface-variant">{record.type}</td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-surface-container">
                      {record.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-sm text-on-surface-variant">
                    {new Date(record.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleStatusUpdate(record.id, "verified")}
                        disabled={updatingRecordId === record.id || record.status === "verified"}
                        className="px-3 py-1 rounded-md text-xs font-semibold bg-green-100 text-green-700 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        Verify
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatusUpdate(record.id, "rejected")}
                        disabled={updatingRecordId === record.id || record.status === "rejected"}
                        className="px-3 py-1 rounded-md text-xs font-semibold bg-red-100 text-red-700 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
