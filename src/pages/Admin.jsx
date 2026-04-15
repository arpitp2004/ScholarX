export default function Admin() {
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
            <span className="block text-2xl font-headline font-bold text-primary">24</span>
            <span className="text-[10px] font-bold uppercase text-on-surface-variant tracking-widest">Pending</span>
          </div>
          <div className="bg-surface-container-low px-6 py-4 rounded-xl text-center">
            <span className="block text-2xl font-headline font-bold text-on-secondary-container">142</span>
            <span className="text-[10px] font-bold uppercase text-on-surface-variant tracking-widest">Verified Today</span>
          </div>
        </div>
      </header>

      {/* Verification Queue */}
      <div className="grid grid-cols-1 gap-6">
        {/* Record Item 1 */}
        <div className="bg-surface-container-lowest rounded-xl p-8 flex flex-col md:flex-row items-center gap-8 transition-all hover:shadow-2xl hover:shadow-on-surface/5 group relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="w-20 h-20 rounded-full bg-surface-container overflow-hidden shrink-0">
            <img className="w-full h-full object-cover" alt="Julian Alexander Vance" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPssKtAv3jmqHLQOCUxe47rxCFXzH1XzNNl2hLns4HEKliZSOX8MlJpq3DMZHSRnf9dH3JZ5gs1ACg5blsVREpWb-1T50ivPtKPDvEAKtIk_8zSUAH8cXkMr1ozF589wbsLuiUHJxBtOMn4vBYGdtFs0pWabsL46xeu8txUrcJYpTw6Fv3LDCtP753vdluflLY-ZVJRc7vtNU-nQASsTr-hwYgFidx2hmt5-unps_BC1xlukacDfhjUhCAD6MkLKuj2a0B-ICmnbo" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-xl font-headline font-bold text-on-surface">Julian Alexander Vance</h3>
              <span className="bg-primary-container text-on-primary-container text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Priority</span>
            </div>
            <p className="text-sm text-on-surface-variant font-medium">B.Sc. Computer Science • Stanford University</p>
            <div className="mt-4 flex gap-6">
              <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">calendar_today</span>
                Uploaded 2h ago
              </div>
              <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">description</span>
                Official_Transcript_V2.pdf
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            <button className="bg-surface-container-high text-on-secondary-container px-5 py-3 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-surface-container-highest transition-colors">
              <span className="material-symbols-outlined text-lg">visibility</span>
              View file
            </button>
            <button className="bg-primary-container text-on-primary-container px-5 py-3 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-primary-fixed transition-colors active:scale-95">
              <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              Approve
            </button>
            <button className="text-error font-semibold px-5 py-3 rounded-lg text-sm flex items-center gap-2 hover:bg-error-container/10 transition-colors">
              <span className="material-symbols-outlined text-lg">cancel</span>
              Reject
            </button>
          </div>
        </div>

        {/* Record Item 2 */}
        <div className="bg-surface-container-lowest rounded-xl p-8 flex flex-col md:flex-row items-center gap-8 transition-all hover:shadow-2xl hover:shadow-on-surface/5 group relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="w-20 h-20 rounded-full bg-surface-container overflow-hidden shrink-0">
            <img className="w-full h-full object-cover" alt="Elena Rodriguez-Chen" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNgI5Mf6MakzSAPhVV2D2AmQ9cDZHwYC9TgmzSs_6vwE9hEICS_eauqXC3SMTKmffF1WfIbqhO0TaewHGn9kXOLEMU-etCVgsLcs7NezQcZ-d_sLsGl0QXeRattIf1rr0tQxgGetY3fvHy1HY2YUMt-63ahyg8hF9vwwntSFu6vtly8_pz7kQ_PVPlkBmSwGHiLiwSve4U7dg6b4DvmKapRY8rOEKKxJHucoLt6JbYE1XGwvs9nVcZCOoiiKKikbjKy5kx7GlqA58" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-xl font-headline font-bold text-on-surface">Elena Rodriguez-Chen</h3>
              <span className="bg-secondary-container text-on-secondary-container text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Standard</span>
            </div>
            <p className="text-sm text-on-surface-variant font-medium">M.A. International Relations • Yale University</p>
            <div className="mt-4 flex gap-6">
              <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">calendar_today</span>
                Uploaded 5h ago
              </div>
              <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">description</span>
                Yale_Grad_Certificate.png
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            <button className="bg-surface-container-high text-on-secondary-container px-5 py-3 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-surface-container-highest transition-colors">
              <span className="material-symbols-outlined text-lg">visibility</span>
              View file
            </button>
            <button className="bg-primary-container text-on-primary-container px-5 py-3 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-primary-fixed transition-colors active:scale-95">
              <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              Approve
            </button>
            <button className="text-error font-semibold px-5 py-3 rounded-lg text-sm flex items-center gap-2 hover:bg-error-container/10 transition-colors">
              <span className="material-symbols-outlined text-lg">cancel</span>
              Reject
            </button>
          </div>
        </div>

        {/* Record Item 3 */}
        <div className="bg-surface-container-lowest rounded-xl p-8 flex flex-col md:flex-row items-center gap-8 transition-all hover:shadow-2xl hover:shadow-on-surface/5 group relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="w-20 h-20 rounded-full bg-surface-container overflow-hidden shrink-0">
            <img className="w-full h-full object-cover" alt="Marcus T. Thorne" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXmoFpIjhKt8dpCSL9PZnHk0lSfIHSyPE-w-NAYtbcdVUbnlDupwErVneHuQ-vMjUv_54vM4ifPHJzJfGzzTUEGgahEEnaT1c0RHAx-4DtkTROXCZQLvXrYpfkyu99kxk39YtdTCzcye2VC6osJmETFmERdqb-U5MAoJ-4-1TrtUWEU_pbfCo0LDVns5D_9IbJ0qU3z4wbvSa4yjZ1Y97dVB5eNU-YcquqkGFhjjvrxL90SNRHGKTyvqLPBCjKKy29nlv9VZcLL2E" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-xl font-headline font-bold text-on-surface">Marcus T. Thorne</h3>
              <span className="bg-error-container/20 text-error text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Flagged</span>
            </div>
            <p className="text-sm text-on-surface-variant font-medium">Ph.D. Theoretical Physics • MIT</p>
            <div className="mt-4 flex gap-6">
              <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-sm">calendar_today</span>
                Uploaded Yesterday
              </div>
              <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-sm text-error">warning</span>
                Transcript_Mismatch_Scan.pdf
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 items-center">
            <button className="bg-surface-container-high text-on-secondary-container px-5 py-3 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-surface-container-highest transition-colors">
              <span className="material-symbols-outlined text-lg">visibility</span>
              View file
            </button>
            <button className="bg-primary-container text-on-primary-container px-5 py-3 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-primary-fixed transition-colors active:scale-95">
              <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              Approve
            </button>
            <button className="text-error font-semibold px-5 py-3 rounded-lg text-sm flex items-center gap-2 hover:bg-error-container/10 transition-colors">
              <span className="material-symbols-outlined text-lg">cancel</span>
              Reject
            </button>
          </div>
        </div>
      </div>

      {/* Footer Pagination */}
      <footer className="mt-12 flex justify-between items-center text-on-surface-variant text-sm font-medium">
        <div>Showing 1-3 of 24 pending records</div>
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
