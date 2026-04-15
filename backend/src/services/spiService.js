import { records } from "../data/db.js";
import AppError from "../utils/AppError.js";

export const defaultWeights = {
  academics: 0.3,
  dsa: 0.3,
  projects: 0.2,
  certifications: 0.1,
  hackathons: 0.05,
  research: 0.05,
};

const SUPPORTED_TYPES = [
  "academics",
  "dsa",
  "projects",
  "certifications",
  "hackathons",
  "research",
];

const normalize = (value, min, max) => {
  if (max === min) {
    return 0;
  }

  return (value - min) / (max - min);
};

const computeAcademics = (data) => {
  if (!data) {
    return 0;
  }

  const cgpa = Number(data.cgpa) || 0;
  const x12 = Number(data.x12) || 0;
  const x10 = Number(data.x10) || 0;

  const alpha1 = 0.6;
  const alpha2 = 0.25;
  const alpha3 = 0.15;

  const academicsRaw = alpha1 * (cgpa * 10) + alpha2 * x12 + alpha3 * x10;
  const transformed = Math.log(1 + academicsRaw);

  return normalize(transformed, 0, Math.log(101));
};

const computeDSA = (data) => {
  if (!data) {
    return 0;
  }

  const easy = Number(data.easy) || 0;
  const medium = Number(data.medium) || 0;
  const hard = Number(data.hard) || 0;
  const rating = Number(data.rating) || 0;

  const score = easy + 2 * medium + 4 * hard + 0.1 * rating;
  return normalize(score, 0, 1000);
};

const computeProjects = (data) => {
  if (!data) {
    return 0;
  }

  let complexityScore = 0;
  if (data.complexity === "basic") {
    complexityScore = 30;
  } else if (data.complexity === "medium") {
    complexityScore = 60;
  } else if (data.complexity === "advanced") {
    complexityScore = 100;
  }

  const techStack = (Number(data.tech_stack) || 1) * 10;
  const impact = Number(data.impact) || 50;
  const deployed = data.deployed ? 20 : 0;

  const score =
    0.4 * complexityScore + 0.2 * techStack + 0.2 * impact + 0.2 * deployed;

  return normalize(score, 0, 100);
};

const computeCertifications = (data) => {
  if (!data) {
    return 0;
  }

  let base = 0.4;
  if (data.platform === "NPTEL") {
    base = 1.0;
  } else if (data.platform === "Coursera") {
    base = 0.7;
  }

  const currentYear = new Date().getFullYear();
  const year = Number(data.year) || currentYear;
  const t = currentYear - year;
  const mu = 0.1;

  return base * Math.exp(-mu * t);
};

const computeHackathons = (data) => {
  if (!data) {
    return 0;
  }

  if (data.role === "winner") {
    return 1;
  }

  if (data.role === "participant") {
    return 0.5;
  }

  return 0;
};

const computeResearch = (data) => {
  if (!data) {
    return 0;
  }

  return data.published ? 1 : 0;
};

const buildStudentData = (userId) => {
  const verifiedUserRecords = records
    .filter(
      (record) => record.userId === String(userId) && record.status === "verified",
    )
    .sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  const studentData = {};

  for (const type of SUPPORTED_TYPES) {
    const latestRecord = verifiedUserRecords.find((record) => record.type === type);
    if (latestRecord) {
      studentData[type] = latestRecord.data;
    }
  }

  return studentData;
};

export const computeSPI = (studentData, weights = defaultWeights) => {
  const A = computeAcademics(studentData.academics);
  const D = computeDSA(studentData.dsa);
  const P = computeProjects(studentData.projects);
  const C = computeCertifications(studentData.certifications);
  const H = computeHackathons(studentData.hackathons);
  const R = computeResearch(studentData.research);

  const lambda = 0.1;
  const interaction = lambda * D * P;

  const spi =
    weights.academics * A +
    weights.dsa * D +
    weights.projects * P +
    weights.certifications * C +
    weights.hackathons * H +
    weights.research * R +
    interaction;

  return {
    spi: Number((spi * 100).toFixed(2)),
    breakdown: { A, D, P, C, H, R },
    growth: Number((interaction * 100).toFixed(2)),
  };
};

export const getSPIForUser = (userId) => {
  if (!userId) {
    throw new AppError("userId is required", 400);
  }

  const studentData = buildStudentData(userId);
  return computeSPI(studentData);
};
