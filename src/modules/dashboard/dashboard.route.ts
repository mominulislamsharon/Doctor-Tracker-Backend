import { Router } from "express";
import { DashboardControllers } from "./dashboard.controller";

const router = Router();

router.get("/summary", DashboardControllers.getDashboardSummary);

router.get("/doctor-statistics", DashboardControllers.getDoctorStatistics);

export default router;
