import { Router } from "express";
import doctorController from "./doctor.controller";
import {
  createDoctorValidationSchema,
  deleteDoctorValidationSchema,
  getAllDoctorsValidationSchema,
  getDoctorByIdValidationSchema,
  getDoctorPatientsValidationSchema,
  updateDoctorValidationSchema,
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

router.patch(
  "/:id",
  validateRequest(updateDoctorValidationSchema),
  doctorController.updateDoctor,
);

router.delete(
  "/:id",
  validateRequest(deleteDoctorValidationSchema),
  doctorController.deleteDoctor,
);

router.get(
  "/:id/patients",
  validateRequest(getDoctorPatientsValidationSchema),
  doctorController.getDoctorPatients,
);

export default router;
