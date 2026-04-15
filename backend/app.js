import express from "express";
import { errorHandler, notFoundHandler } from "./src/middleware/errorHandler.js";
import adminRecordsRoutes from "./src/routes/adminRecordsRoutes.js";
import healthRoutes from "./src/routes/healthRoutes.js";
import recordsRoutes from "./src/routes/recordsRoutes.js";
import spiRoutes from "./src/routes/spiRoutes.js";

const app = express();

app.use(express.json());
app.use("/", healthRoutes);
app.use("/api", recordsRoutes);
app.use("/api", spiRoutes);
app.use("/api/admin", adminRecordsRoutes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
