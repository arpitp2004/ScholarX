import { getHealthStatus } from "../services/healthService.js";

export const getHealth = (req, res) => {
  const result = getHealthStatus();

  res.status(200).json({
    success: true,
    message: "Health status fetched successfully",
    data: result,
  });
};
