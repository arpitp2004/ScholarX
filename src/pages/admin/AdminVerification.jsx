import { useEffect, useMemo, useState } from "react";
import { getAdminRecords, updateRecordStatus } from "../../services/api";

export default function AdminVerification() {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [updatingRecordId, setUpdatingRecordId] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  const fetchRecords = async () => {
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
    fetchRecords();
  }, []);

  const pendingRecords = useMemo(
    () => records.filter((record) => record.status === "pending"),
    [records]
  );

  const handleVerify = async (recordId) => {
    setActionMessage("");
    setUpdatingRecordId(recordId);

    try {
      await updateRecordStatus(recordId, { status: "verified" });
      setActionMessage("Record verified successfully.");
      await fetchRecords();
    } catch (error) {
      setActionMessage(error.message || "Failed to verify record.");
    } finally {
      setUpdatingRecordId("");
    }
  };

  const handleReject = async (recordId) => {
    const reason = window.prompt("Enter rejection reason (optional):", "") || "";
    setActionMessage("");
    setUpdatingRecordId(recordId);

    try {
      await updateRecordStatus(recordId, { status: "rejected", reason });
      setActionMessage("Record rejected.");
      await fetchRecords();
    } catch (error) {
      setActionMessage(error.message || "Failed to reject record.");
    } finally {
      setUpdatingRecordId("");
    }
  };

  return (
    <div className="p-12 max-w-7xl mx-auto">
      <header className="mb-10 flex items-end justify-between">
        <div>
          <h2 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2">Verification Queue</h2>
          <p className="text-on-surface-variant max-w-lg font-medium leading-relaxed">
            Review and validate pending academic credentials and institutional records.
          </p>
        </div>
        <button
          type="button"
          onClick={fetchRecords}
          disabled={isLoading}
          className="px-8 py-3 bg-primary text-on-primary rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isLoading ? "Refreshing..." : "Refresh Database"}
        </button>
      </header>

      {actionMessage && (
        <p className="mb-6 text-sm font-medium text-on-surface-variant bg-surface-container-low px-6 py-3 rounded-xl">
          {actionMessage}
        </p>
      )}

      {isLoading ? (
        <div className="bg-surface-container-low/50 border-2 border-dashed border-outline-variant/30 rounded-[48px] p-24 text-center">
          <p className="text-on-surface-variant font-medium">Loading verification queue...</p>
        </div>
      ) : errorMessage ? (
        <div className="bg-surface-container-low/50 border-2 border-dashed border-outline-variant/30 rounded-[48px] p-24 text-center">
          <p className="text-red-600 font-medium">{errorMessage}</p>
        </div>
      ) : pendingRecords.length === 0 ? (
        <div className="bg-surface-container-low/50 border-2 border-dashed border-outline-variant/30 rounded-[48px] p-24 text-center">
          <div className="w-20 h-20 bg-surface-container rounded-3xl flex items-center justify-center mx-auto mb-6">
            <span className="material-symbols-outlined text-4xl text-outline-variant">verified_user</span>
          </div>
          <h3 className="text-2xl font-bold text-on-surface mb-2">Queue is Empty</h3>
          <p className="text-on-surface-variant font-medium">All pending verifications have been processed.</p>
        </div>
      ) : (
        <div className="space-y-6">
          <p className="text-sm font-bold text-on-surface-variant">
            {pendingRecords.length} record{pendingRecords.length !== 1 ? "s" : ""} awaiting review
          </p>
          {pendingRecords.map((record) => (
            <div
              key={record.id}
              className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm ring-1 ring-outline-variant/10 flex flex-col md:flex-row gap-8 items-start"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl text-primary">description</span>
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-lg font-bold text-on-surface tracking-tight">{record.title}</h3>
                <div className="flex flex-wrap items-center gap-4 text-xs text-on-surface-variant font-medium">
                  <span className="bg-surface-container px-3 py-1 rounded-full font-semibold text-secondary">{record.type}</span>
                  <span>User: {record.userId}</span>
                  <span>{new Date(record.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => handleVerify(record.id)}
                  disabled={updatingRecordId === record.id}
                  className="px-6 py-2.5 rounded-xl text-sm font-bold bg-green-100 text-green-700 hover:bg-green-200 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {updatingRecordId === record.id ? "..." : "Approve"}
                </button>
                <button
                  type="button"
                  onClick={() => handleReject(record.id)}
                  disabled={updatingRecordId === record.id}
                  className="px-6 py-2.5 rounded-xl text-sm font-bold bg-red-100 text-red-700 hover:bg-red-200 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {updatingRecordId === record.id ? "..." : "Reject"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
