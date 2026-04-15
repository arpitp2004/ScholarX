export default function AdminVerification() {
  return (
    <div className="p-12 max-w-7xl mx-auto">
      <header className="mb-10">
        <h2 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2">Verification Queue</h2>
        <p className="text-on-surface-variant max-w-lg font-medium leading-relaxed">
          Review and validate pending academic credentials and institutional records.
        </p>
      </header>
      
      <div className="bg-surface-container-low/50 border-2 border-dashed border-outline-variant/30 rounded-[48px] p-24 text-center">
        <div className="w-20 h-20 bg-surface-container rounded-3xl flex items-center justify-center mx-auto mb-6">
          <span className="material-symbols-outlined text-4xl text-outline-variant">verified_user</span>
        </div>
        <h3 className="text-2xl font-bold text-on-surface mb-2">Queue is Empty</h3>
        <p className="text-on-surface-variant font-medium">All pending verifications have been processed for today.</p>
        <button className="mt-8 px-8 py-3 bg-primary text-on-primary rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
          Refresh Database
        </button>
      </div>
    </div>
  );
}
