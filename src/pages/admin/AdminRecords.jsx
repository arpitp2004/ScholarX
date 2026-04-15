export default function AdminRecords() {
  return (
    <div className="p-12 max-w-7xl mx-auto">
      <header className="mb-10">
        <h2 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2">Academic Repository</h2>
        <p className="text-on-surface-variant max-w-lg font-medium leading-relaxed">
          Comprehensive database of all verified student records and archived transcripts.
        </p>
      </header>

      <div className="bg-surface-container-low/50 border-2 border-dashed border-outline-variant/30 rounded-[48px] p-24 text-center">
        <div className="w-20 h-20 bg-surface-container rounded-3xl flex items-center justify-center mx-auto mb-6">
          <span className="material-symbols-outlined text-4xl text-outline-variant">inventory</span>
        </div>
        <h3 className="text-2xl font-bold text-on-surface mb-2">No Records Found</h3>
        <p className="text-on-surface-variant font-medium">The record vault is currently being indexed. Please try again in a few moments.</p>
        <button className="mt-8 px-8 py-3 bg-secondary text-on-secondary rounded-full font-bold shadow-lg shadow-secondary/20 hover:scale-105 transition-transform">
          Re-Index Vault
        </button>
      </div>
    </div>
  );
}
