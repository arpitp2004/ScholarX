import { useEffect, useState } from "react";
import { getSPI } from "../../services/api";

const BREAKDOWN_FIELDS = [
  { key: "A", label: "Academics" },
  { key: "D", label: "DSA" },
  { key: "P", label: "Projects" },
  { key: "C", label: "Certifications" },
  { key: "H", label: "Hackathons" },
  { key: "R", label: "Research" },
];

export default function SPIAnalytics() {
  const [spiData, setSpiData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const studentUserId = "u1";

  useEffect(() => {
    const fetchSPI = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const response = await getSPI({ userId: studentUserId });
        setSpiData(response?.data || null);
      } catch (error) {
        setErrorMessage(error.message || "Failed to load SPI data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchSPI();
  }, []);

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
              </div>
              <div className="px-4 py-2 bg-surface-container rounded-xl">
                <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                  Growth
                </p>
                <p className="text-xl font-bold text-primary">{spiData.growth}</p>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BREAKDOWN_FIELDS.map((item) => (
              <div
                key={item.key}
                className="bg-surface-container-low p-6 rounded-2xl shadow-sm"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  {item.label}
                </p>
                <p className="text-3xl font-extrabold text-primary mt-3">
                  {Number(spiData.breakdown?.[item.key] || 0).toFixed(4)}
                </p>
              </div>
            ))}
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
