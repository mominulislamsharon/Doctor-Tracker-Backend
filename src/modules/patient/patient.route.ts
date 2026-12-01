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

router.get(
  "/",
  validateRequest(PatientValidation.getAllPatientsValidationSchema),
  PatientController.getAllPatients,
);

router.get(
  "/:id",
  validateRequest(PatientValidation.getSinglePatientValidationSchema),
  PatientController.getSinglePatient,
);

router.patch(
  "/:id",
  validateRequest(PatientValidation.updatePatientValidationSchema),
  PatientController.updatePatient,
);

router.delete(
  "/:id",
  validateRequest(PatientValidation.getSinglePatientValidationSchema),
  PatientController.deletPatient,
);

export default router;
