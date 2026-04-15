import { records } from "../data/db.js";
import { normalizeScores } from "./spiNormalizer.js";
import AppError from "../utils/AppError.js";

/**
 * SPI Weights (user-specified formula):
 * SPI = (academics × 0.40) + (dsa × 0.25) + (projects × 0.15) +
 *       (certifications × 0.10) + (hackathons × 0.05) + (research × 0.05)
 */
const SPI_WEIGHTS = {
  academics: 0.40,
  dsa: 0.25,
  projects: 0.15,
  certifications: 0.10,
  hackathons: 0.05,
  research: 0.05,
};

/**
 * In-memory store for previous SPI values per user.
 * Used to compute growth percentage.
 */
const previousSPIMap = new Map();

/**
 * Compute the weighted SPI from a breakdown object (each field 0-10).
 */
const computeWeightedSPI = (breakdown) => {
  let spi = 0;
  for (const [key, weight] of Object.entries(SPI_WEIGHTS)) {
    spi += (breakdown[key] || 0) * weight;
  }
  return Number(spi.toFixed(2));
};

/**
 * Compute growth percentage:
 * Growth % = ((Current_SPI − Previous_SPI) / Previous_SPI) × 100
 *
 * Returns 0 if no previous SPI exists.
 */
const computeGrowth = (userId, currentSPI) => {
  const previousSPI = previousSPIMap.get(userId);

  // Update stored SPI for next comparison
  previousSPIMap.set(userId, currentSPI);

  if (previousSPI === undefined || previousSPI === 0) {
    return 0;
  }

  return Number((((currentSPI - previousSPI) / previousSPI) * 100).toFixed(2));
};

/**
 * Main function: get SPI for a specific user.
 *
 * 1. Filter verified records for this user
 * 2. Run through spiNormalizer to get 0-10 per category
 * 3. Compute weighted aggregate SPI
 * 4. Compute growth %
 */
export const getSPIForUser = (userId) => {
  if (!userId) {
    throw new AppError("userId is required", 400);
  }

  const verifiedRecords = records.filter(
    (record) => record.userId === String(userId) && record.status === "verified"
  );

  const breakdown = normalizeScores(verifiedRecords);
  const spi = computeWeightedSPI(breakdown);
  const growth = computeGrowth(userId, spi);

  return { spi, breakdown, growth };
};
