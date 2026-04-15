import {
  createRecord,
  getAllRecords,
  getRecordsByUserId,
  updateRecordStatus,
} from "../services/recordsService.js";
import catchAsync from "../utils/catchAsync.js";

export const createRecordController = catchAsync((req, res) => {
  const { userId, type, title, data } = req.body;

  let parsedData = {};
  if (typeof data === "string" && data.trim()) {
    try {
      parsedData = JSON.parse(data);
    } catch (error) {
      parsedData = { raw: data };
    }
  } else if (typeof data === "object" && data !== null) {
    parsedData = data;
  }

  if (req.file) {
    parsedData.file = {
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
    };
  }

  const record = createRecord({ userId, type, title, data: parsedData });

  res.status(201).json({
    success: true,
    message: "Record created successfully",
    data: record,
  });
});

export const getUserRecordsController = catchAsync((req, res) => {
  const userId = req.query.userId || req.headers["x-user-id"];
  const userRecords = getRecordsByUserId(userId);

  res.status(200).json({
    success: true,
    message: "User records fetched successfully",
    data: userRecords,
  });
});

export const getAllRecordsController = catchAsync((req, res) => {
  const allRecords = getAllRecords();

  res.status(200).json({
    success: true,
    message: "All records fetched successfully",
    data: allRecords,
  });
});

export const updateRecordStatusController = catchAsync((req, res) => {
  const { id } = req.params;
  const { status, reason } = req.body;
  const updatedRecord = updateRecordStatus(id, status, reason);

  res.status(200).json({
    success: true,
    message: "Record status updated successfully",
    data: updatedRecord,
  });
});
