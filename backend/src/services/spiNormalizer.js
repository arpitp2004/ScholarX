/**
 * spiNormalizer.js
 *
 * Pure function that converts an array of verified records into
 * normalized 0–10 scores per category.
 *
 * Does NOT access the database directly — it receives records as input.
 */

const clamp = (value, min = 0, max = 10) => Math.min(max, Math.max(min, value));

/**
 * Academics: cgpa out of 10 → return cgpa directly
 */
const normalizeAcademics = (records) => {
  const academicRecords = records.filter((r) => r.type === "academics");
  if (academicRecords.length === 0) return 0;

  // Use the latest record's cgpa
  const latest = academicRecords[0];
  const cgpa = Number(latest.data?.cgpa) || 0;
  return clamp(cgpa);
};

/**
 * DSA: easy * 1 + medium * 2 + hard * 3
 * Normalize by dividing by 300 and multiplying by 10
 */
const normalizeDSA = (records) => {
  const dsaRecords = records.filter((r) => r.type === "dsa");
  if (dsaRecords.length === 0) return 0;

  let totalEasy = 0;
  let totalMedium = 0;
  let totalHard = 0;

  for (const record of dsaRecords) {
    totalEasy += Number(record.data?.easy) || 0;
    totalMedium += Number(record.data?.medium) || 0;
    totalHard += Number(record.data?.hard) || 0;
  }

  const rawScore = totalEasy * 1 + totalMedium * 2 + totalHard * 3;
  return clamp((rawScore / 300) * 10);
};

/**
 * Projects: base 5 + 1 per project + 1 if deployed, cap at 10
 */
const normalizeProjects = (records) => {
  const projectRecords = records.filter((r) => r.type === "projects");
  if (projectRecords.length === 0) return 0;

  let score = 5;
  for (const record of projectRecords) {
    score += 1;
    const deployed = record.data?.deployed;
    if (deployed === true || deployed === "true" || deployed === "Yes") {
      score += 1;
    }
  }

  return clamp(score);
};

/**
 * Certifications: beginner = 1, intermediate = 2, advanced = 3
 * Sum all certs, normalize to 0–10 (divide by 15 * 10, capped)
 */
const normalizeCertifications = (records) => {
  const certRecords = records.filter((r) => r.type === "certifications");
  if (certRecords.length === 0) return 0;

  let totalScore = 0;
  for (const record of certRecords) {
    const level = String(record.data?.level || "").toLowerCase();
    if (level.includes("advanced") || level.includes("expert")) {
      totalScore += 3;
    } else if (level.includes("intermediate") || level.includes("professional")) {
      totalScore += 2;
    } else {
      totalScore += 1;
    }
  }

  // Normalize: 5 advanced certs (15 pts) = perfect 10
  return clamp((totalScore / 15) * 10);
};

/**
 * Hackathons: participated * 2 + wins * 5
 * Normalize to 0–10 (divide by 25 * 10, capped)
 */
const normalizeHackathons = (records) => {
  const hackRecords = records.filter((r) => r.type === "hackathons");
  if (hackRecords.length === 0) return 0;

  let participated = 0;
  let wins = 0;

  for (const record of hackRecords) {
    participated += 1;
    const achievement = String(record.data?.achievement || "").toLowerCase();
    const role = String(record.data?.role || "").toLowerCase();
    if (
      achievement.includes("winner") ||
      achievement.includes("first") ||
      achievement.includes("1st") ||
      role === "winner"
    ) {
      wins += 1;
    }
  }

  const rawScore = participated * 2 + wins * 5;
  // 5 hackathons with 5 wins = 35, so normalize by 35
  return clamp((rawScore / 35) * 10);
};

/**
 * Research: papers * 3 + published bonus 5 per published paper
 * Normalize to 0–10 (divide by 40 * 10, capped)
 */
const normalizeResearch = (records) => {
  const researchRecords = records.filter((r) => r.type === "research");
  if (researchRecords.length === 0) return 0;

  let totalScore = 0;
  for (const record of researchRecords) {
    totalScore += 3; // per paper
    const published = record.data?.published;
    if (published === true || published === "true" || published === "Yes") {
      totalScore += 5;
    }
  }

  // 5 published papers = 40 pts → perfect 10
  return clamp((totalScore / 40) * 10);
};

/**
 * Main normalizer function.
 *
 * @param {Array} verifiedRecords - Array of records with status === "verified"
 * @returns {{ academics: number, dsa: number, projects: number, certifications: number, hackathons: number, research: number }}
 */
export const normalizeScores = (verifiedRecords) => {
  // Sort by newest first so latest records take priority
  const sorted = [...verifiedRecords].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return {
    academics: Number(normalizeAcademics(sorted).toFixed(2)),
    dsa: Number(normalizeDSA(sorted).toFixed(2)),
    projects: Number(normalizeProjects(sorted).toFixed(2)),
    certifications: Number(normalizeCertifications(sorted).toFixed(2)),
    hackathons: Number(normalizeHackathons(sorted).toFixed(2)),
    research: Number(normalizeResearch(sorted).toFixed(2)),
  };
};
