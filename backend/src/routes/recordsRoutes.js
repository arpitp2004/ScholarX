import { Router } from "express";
import {
  createRecordController,
  getUserRecordsController,
} from "../controllers/recordsController.js";
import upload from "../middleware/uploadMiddleware.js";

const router = Router();

router.post("/records", upload.single("file"), createRecordController);
router.get("/records", getUserRecordsController);

export default router;
