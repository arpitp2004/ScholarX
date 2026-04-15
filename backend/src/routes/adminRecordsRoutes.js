import { Router } from "express";
import {
  getAllRecordsController,
  updateRecordStatusController,
} from "../controllers/recordsController.js";

const router = Router();

router.get("/records", getAllRecordsController);
router.patch("/records/:id", updateRecordStatusController);

export default router;
