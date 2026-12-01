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

const getAllPatients = catchAsync(async (req: Request, res: Response) => {
  const result = await PatientServices.getAllPatientsService(req.query);

  res.status(200).json({
    success: true,
    message: "Patients retrieved successfully",
    meta: result.meta,
    data: result.data,
  });
});

const getSinglePatient = catchAsync(async (req: Request, res: Response) => {
  const result = await PatientServices.getSinglePatientService(
    req.params.id as string,
  );

  res.status(200).json({
    success: true,
    message: "Patient retrieved successfully",
    data: result,
  });
});

const updatePatient = catchAsync(async (req: Request, res: Response) => {
  const result = await PatientServices.updatePatientService(
    req.params.id as string,
    req.body,
  );

  res.status(200).json({
    success: true,
    message: "Patient updated successfully",
    data: result,
  });
});

const deletPatient = catchAsync(async (req: Request, res: Response) => {
  const result = await PatientServices.deletePatientService(
    req.params.id as string,
  );

  res.status(200).json({
    success: true,
    message: "Patient deleted successfully",
    data: result,
  });
});

export const PatientController = {
  createPatient,
  getAllPatients,
  getSinglePatient,
  updatePatient,
  deletPatient,
};
