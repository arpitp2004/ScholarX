import { generateId, records } from "../data/db.js";
import AppError from "../utils/AppError.js";

const VALID_STATUSES = ["pending", "verified", "rejected"];

const createUploadPayload = (data) => {
  if (data === undefined || data === null) {
    return {};
  }

  if (typeof data === "object") {
    return data;
  }

  return { value: data };
};

export const createRecord = ({ userId, type, title, data }) => {
  if (!userId || !type || !title) {
    throw new AppError("userId, type, and title are required", 400);
  }

  const newRecord = {
    id: generateId(),
    userId: String(userId),
    type: String(type),
    title: String(title),
    data: createUploadPayload(data),
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  records.push(newRecord);
  return newRecord;
};

export const getRecordsByUserId = (userId) => {
  if (!userId) {
    throw new AppError("userId is required", 400);
  }

  return records.filter((record) => record.userId === String(userId));
};

export const getAllRecords = () => records;

export const updateRecordStatus = (id, status, reason) => {
  if (!VALID_STATUSES.includes(status)) {
    throw new AppError("Invalid status", 400);
  }

  const record = records.find((item) => item.id === String(id));

  if (!record) {
    throw new AppError("Record not found", 404);
  }

  record.status = status;

  if (status === "rejected") {
    if (reason && String(reason).trim()) {
      record.data = {
        ...record.data,
        rejectionReason: String(reason).trim(),
      };
    }
  } else if (record.data?.rejectionReason) {
    const { rejectionReason, ...restData } = record.data;
    record.data = restData;
  }

  return record;
};
