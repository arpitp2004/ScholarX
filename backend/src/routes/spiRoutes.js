import { Router } from "express";
import { getSPIController } from "../controllers/spiController.js";

const router = Router();

router.get("/spi", getSPIController);

export default router;
