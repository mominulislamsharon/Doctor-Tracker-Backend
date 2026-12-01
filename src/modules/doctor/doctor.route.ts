import { Router } from "express";
import doctorController from "./doctor.controller";
import {
  createDoctorValidationSchema,
  getAllDoctorsValidationSchema,
} from "./doctor.validation";
import validateRequest from "../../middlewares/validationRequest";

const router = Router();

router.post(
  "/",
  validateRequest(createDoctorValidationSchema),
  doctorController.createDoctor,
);

router.get(
  "/",
  validateRequest(getAllDoctorsValidationSchema),
  doctorController.getAllDoctors,
);

export default router;
