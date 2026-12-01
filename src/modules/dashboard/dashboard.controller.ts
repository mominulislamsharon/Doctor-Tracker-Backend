import catchAsync from "../../utils/catchAsync";
import { Request, Response } from "express";
import { DashboardServices } from "./dashboard.service";

const getDashboardSummary = catchAsync(async (req: Request, res: Response) => {
  const result = await DashboardServices.getDashboardSummeryService();

  res.status(200).json({
    success: true,
    message: "Dashboard summary retrieved successfully",
    data: result,
  });
});

const getDoctorStatistics = catchAsync(async (req: Request, res: Response) => {
  const result = await DashboardServices.getDoctorStatisticsService();

  res.status(200).json({
    success: true,
    message: "Doctor statistics retrieved successfully",
    data: result,
  });
});

export const DashboardControllers = {
  getDashboardSummary,
  getDoctorStatistics,
};
