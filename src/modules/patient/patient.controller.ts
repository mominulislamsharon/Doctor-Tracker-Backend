import { Request, Response } from "express";
import { PatientServices } from "./patient.service";
import catchAsync from "../../utils/catchAsync";

const createPatient = catchAsync(async (req: Request, res: Response) => {
  const result = await PatientServices.createPatientService(req.body);

  res.status(201).json({
    success: true,
    message: "Patient created successfully",
    data: result,
  });
});

export const PatientController = {
  createPatient,
};
