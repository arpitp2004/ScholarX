import { useEffect, useState } from "react";
import { getSPI } from "../../services/api";
import { useUser } from "../../context/UserContext";

const BREAKDOWN_FIELDS = [
  { key: "academics", label: "Academics", icon: "school" },
  { key: "dsa", label: "DSA", icon: "terminal" },
  { key: "projects", label: "Projects", icon: "deployed_code" },
  { key: "certifications", label: "Certifications", icon: "verified" },
  { key: "hackathons", label: "Hackathons", icon: "workspace_premium" },
  { key: "research", label: "Research", icon: "menu_book" },
];

export default function SPIAnalytics() {
  const { user } = useUser();
  const [spiData, setSpiData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!user?.id) return;
    const fetchSPI = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const response = await getSPI(user.id);
        setSpiData(response?.data || null);
      } catch (error) {
        setErrorMessage(error.message || "Failed to load SPI data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchSPI();
  }, [user?.id]);

  return (
    <div className="p-12 space-y-8">
      <header>
        <h2 className="text-4xl font-extrabold tracking-tighter text-primary">
          SPI Analytics
        </h2>
        <p className="text-on-surface-variant mt-2 font-medium">
          Scholastic Performance Index based on verified records.
        </p>
      </header>

      {isLoading ? (
        <div className="bg-surface-container-lowest p-10 rounded-2xl text-center">
          <p className="text-on-surface-variant font-medium">Loading SPI analytics...</p>
        </div>
      ) : errorMessage ? (
        <div className="bg-surface-container-lowest p-10 rounded-2xl text-center">
          <p className="text-red-600 font-medium">{errorMessage}</p>
        </div>
      ) : spiData ? (
        <>
          <section className="bg-surface-container-lowest p-10 rounded-2xl shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-on-surface-variant">
              Aggregate SPI
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-6">
              <div>
                <p className="text-6xl font-extrabold tracking-tighter text-primary">
                  {spiData.spi}
                </p>
                <p className="text-xs text-on-surface-variant mt-1 font-medium">out of 10.0</p>
              </div>
              <div className="px-6 py-4 bg-surface-container rounded-xl">
                <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                  Growth
                </p>
                <p className={`text-2xl font-bold ${spiData.growth > 0 ? 'text-green-600' : spiData.growth < 0 ? 'text-red-600' : 'text-primary'}`}>
                  {spiData.growth > 0 ? '+' : ''}{spiData.growth}%
                </p>
              </div>
            </div>

            {/* SPI Formula */}
            <div className="mt-6 px-4 py-3 bg-surface-container-low rounded-xl">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                Formula: (A × 0.40) + (D × 0.25) + (P × 0.15) + (C × 0.10) + (H × 0.05) + (R × 0.05)
              </p>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BREAKDOWN_FIELDS.map((item) => {
              const score = Number(spiData.breakdown?.[item.key] || 0);
              const percentage = (score / 10) * 100;
              return (
                <div
                  key={item.key}
                  className="bg-surface-container-low p-6 rounded-2xl shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-lg">{item.icon}</span>
                    </div>
                    <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                      {item.label}
                    </p>
                  </div>
                  <p className="text-3xl font-extrabold text-primary">
                    {score.toFixed(2)}
                    <span className="text-sm font-bold text-on-surface-variant/40 ml-1">/ 10</span>
                  </p>
                  {/* Progress bar */}
                  <div className="mt-3 w-full h-2 bg-surface-container rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </section>
        </>
      ) : (
        <div className="bg-surface-container-lowest p-10 rounded-2xl text-center">
          <p className="text-on-surface-variant font-medium">No SPI data available.</p>
        </div>
      )}
    </div>
  );
}
