import { Router } from "express";
import doctorController from "./doctor.controller";
import {
  createDoctorValidationSchema,
  getAllDoctorsValidationSchema,
  getDoctorByIdValidationSchema,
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

router.get(
  "/:id",
  validateRequest(getDoctorByIdValidationSchema),
  doctorController.getDoctorById,
);

export default router;
