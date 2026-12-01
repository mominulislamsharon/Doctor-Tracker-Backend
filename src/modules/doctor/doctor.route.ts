import { Router } from "express";
import doctorController from "./doctor.controller";
import { createDoctorValidationSchema } from "./doctor.validation";
import validateRequest from "../../middlewares/validationRequest";

const router = Router();

router.post(
  "/",
  validateRequest(createDoctorValidationSchema),
  doctorController.createDoctor,
);

export default router;
