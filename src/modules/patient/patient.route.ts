import { Router } from "express";

import { PatientValidation } from "./patient.validation";
import validateRequest from "../../middlewares/validationRequest";
import { PatientController } from "./patient.controller";

const router = Router();

router.post(
  "/",
  validateRequest(PatientValidation.createPatientValidationSchema),
  PatientController.createPatient,
);

export default router;
