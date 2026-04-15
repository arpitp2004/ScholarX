import { Link } from 'react-router-dom';
import PerformanceBloom from '../components/PerformanceBloom';

export default function Home() {
  return (
    <main className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Hero Section */}
      <section className="relative mb-32 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-sm font-semibold mb-8">
          <span className="material-symbols-outlined text-[18px]">verified</span>
          Academic Curator v2.0
        </div>
        <h1 className="text-6xl md:text-[5.5rem] font-extrabold tracking-tight text-on-surface mb-8 leading-[1.05] max-w-5xl">
          Beyond CGPA.<br />
          <span className="text-primary">Towards Complete Evaluation.</span>
        </h1>
        <p className="text-xl md:text-2xl text-on-surface-variant font-medium max-w-2xl leading-relaxed mb-12">
          A centralized platform for student records and performance indexing, redefining how academic potential is measured and curated.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link to="/login" className="primary-gradient text-on-primary text-lg px-10 py-4 rounded-xl font-bold editorial-shadow active:scale-95 transition-transform duration-200">
            Get Started
          </Link>
          <Link to="/student/dashboard" className="bg-surface-container-high text-on-secondary-container text-lg px-10 py-4 rounded-xl font-bold active:scale-95 transition-transform duration-200">
            View Demo
          </Link>
        </div>
        {/* Decorative Visual Layer */}
        <div className="mt-24 w-full aspect-[21/9] rounded-2xl overflow-hidden bg-surface-container-low p-4">
          <div className="w-full h-full rounded-xl bg-surface-container-lowest editorial-shadow overflow-hidden relative">
            <img
              className="w-full h-full object-cover opacity-60"
              alt="Dashboard preview showing student performance analytics"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDv9gBuVfh_dgTujbtZMvFlejaX4fogcDlLeGLSV36XzofFCiy6a-iaTVVb0yWmVdUMPb0RRqa170wNzwcm7CCa9kJ-bR1opI8Yrf7cpVJ1V2Pi77BFxPNMFamkqcZ0_eapGNFDkTUbUsBAM89uYq2WWrqTe77PIVypR5YSZkZlw8hl-cKnlCw2efh50IQ-fbSExPoG-bxxdEwUfLoLsKjT__y9AdbBok7zfLMtPZPn5ti1Gb-k7GfPbdmbQirqxjoEu37nR3Taq90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Digital Vault Card */}
        <div className="group bg-surface-container-lowest p-8 rounded-[2rem] editorial-shadow transition-all duration-300 hover:-translate-y-2">
          <div className="w-14 h-14 rounded-2xl bg-primary-container flex items-center justify-center text-primary mb-8">
            <span className="material-symbols-outlined text-3xl">folder_shared</span>
          </div>
          <h3 className="text-2xl font-bold text-on-surface mb-4">Digital Vault</h3>
          <p className="text-on-surface-variant leading-relaxed mb-8">
            Secure, tamper-proof repository for every academic achievement, certification, and record. Your legacy, protected.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm font-semibold text-primary">
              <span className="material-symbols-outlined text-[18px]">verified</span>
              Verified Records
            </div>
            <PerformanceBloom percentage={85} />
          </div>
        </div>

        {/* SPI Evaluation Card */}
        <div className="group bg-primary text-on-primary p-8 rounded-[2rem] editorial-shadow transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-8">
              <span className="material-symbols-outlined text-3xl">insights</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">SPI Evaluation</h3>
            <p className="text-white/80 leading-relaxed mb-8">
              Student Performance Indexing uses advanced analytics to map multidimensional growth beyond traditional metrics.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-white/10 px-3 py-1 rounded-full text-xs font-bold">Analytics</span>
              <span className="bg-white/10 px-3 py-1 rounded-full text-xs font-bold">Growth Map</span>
            </div>
          </div>
          <div className="absolute -right-8 -bottom-8 opacity-10">
            <span className="material-symbols-outlined text-[200px]">auto_graph</span>
          </div>
        </div>

        {/* Discussion Card */}
        <div className="group bg-surface-container-lowest p-8 rounded-[2rem] editorial-shadow transition-all duration-300 hover:-translate-y-2">
          <div className="w-14 h-14 rounded-2xl bg-tertiary-container flex items-center justify-center text-tertiary mb-8">
            <span className="material-symbols-outlined text-3xl">forum</span>
          </div>
          <h3 className="text-2xl font-bold text-on-surface mb-4">Discussion</h3>
          <p className="text-on-surface-variant leading-relaxed mb-8">
            Collaborative spaces for peers and mentors to discuss course loads, certifications, and academic roadmaps.
          </p>
          <div className="flex -space-x-3">
            <div className="w-10 h-10 rounded-full border-2 border-surface-container-lowest overflow-hidden bg-slate-200">
              <img className="w-full h-full object-cover" alt="Student 1" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-TqfFlyfqSy-1iwus4O83vAeb9-IpCyyf3WVPZsHvR_yFzSZaicX2hr3OicBmucNuAD563WDkYN_-rHZLl7G1qWMxdzuG5VxOSwnd5qLQ90GCKiFoj_gCa9hCg9F5PgjnvBDfJvskqB-TyI85xKZQq-6-zmktIvcBv5GCGArVH5JFDBjtHOtl4XnxcYnpV_WEBK86nKjof4mCJUQjGmyYMu_diB8f5aTmglS-UfNdQCWXbKxjBYscjtDlz1qpyHxNhvjLD3s78wk" />
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-surface-container-lowest overflow-hidden bg-slate-200">
              <img className="w-full h-full object-cover" alt="Student 2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsxktOk-P5epLKr6RSfOy_kFm6YDpjv5fmN9aUKvqsepXj2ZaC5m83KPnZb4augHMp9ylTUzb6MGGsv7265Ig5xFlxq4NTj8iUxNVGkhBw9lIT6UwXY0OJwvQ0qtV9Bo_eExmqtYEYAYptRSopd68N6PJKCjGW8ORNFz7wffGPDedV3SplV2hmUcJXimi-hDbemQk9XQSVAJ83hUGDUH_UahudqE4VXsLUQWF4szd7GEPd8mspD7p2BNR5r0uz5HcJQch4Ig5pTPY" />
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-surface-container-lowest overflow-hidden bg-slate-200">
              <img className="w-full h-full object-cover" alt="Student 3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAR84zFM18qNLgLmACZUplFDAw5FO7X2hFZn-EQRA5GUC2fyzOwMj2vaD0VBAZeJIIkGV4OtHCxkfEdXUHh4wz_ff3IYiH5G7pmfO6oy0oxCbXBZKgOnG8EFseklcTpOQnbMn3OkT1KUG7JcFRI2eJNtOqusqNPTsws-gUhf9LBl78fDP-xVglsG-yVGePhm7qEGsas1oc5T943mbJT2hRxP9NcQf9e66k4CXA-dn8CLXnU4ko648rsC90OSSyi2bf8bkx3yiKm-bw" />
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-surface-container-lowest bg-primary text-on-primary flex items-center justify-center text-xs font-bold">
              +12
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / Institutional CTA */}
      <section className="mt-32 p-12 rounded-[3rem] bg-surface-container-low flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-lg">
          <h2 className="text-4xl font-extrabold text-on-surface mb-4">Transform your Institution</h2>
          <p className="text-on-surface-variant text-lg leading-relaxed">
            Join over 450+ global universities using ScholrX to modernize their academic indexing and record management systems.
          </p>
        </div>
        <div className="flex w-full md:w-auto gap-2">
          <input
            className="flex-grow md:w-80 px-6 py-4 rounded-xl bg-surface-container-lowest border-none focus:ring-2 focus:ring-primary text-on-surface"
            placeholder="University Email"
            type="email"
          />
          <button className="primary-gradient text-on-primary px-8 py-4 rounded-xl font-bold editorial-shadow active:scale-95 transition-transform duration-200 whitespace-nowrap">
            Book Demo
          </button>
        </div>
      </section>
    </main>
  );
}
