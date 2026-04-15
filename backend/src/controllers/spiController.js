import { getSPIForUser } from "../services/spiService.js";
import catchAsync from "../utils/catchAsync.js";

export const getSPIController = catchAsync((req, res) => {
  const userId = req.query.userId || req.headers["x-user-id"];
  const result = getSPIForUser(userId);

  res.status(200).json({
    success: true,
    message: "SPI fetched successfully",
    data: {
      spi: result.spi,
      breakdown: result.breakdown,
      growth: result.growth,
    },
  });
});
