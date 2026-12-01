import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import doctorService from "./doctor.service";

const createDoctor = catchAsync(async (req: Request, res: Response) => {
  const result = await doctorService.createDoctorService(req.body);

  res.status(201).json({
    success: true,
    message: "Doctor created successfully",
    data: result,
  });
});

const getAllDoctors = catchAsync(async (req: Request, res: Response) => {
  const result = await doctorService.getAllDoctorsService({
    page: Number(req.query.page) || 1,
    limit: Number(req.query.limit) || 10,
    search: req.query.search as string,
    specialization: req.query.specialization as string,
    dateFrom: req.query.dateFrom as string,
    dateTo: req.query.dateTo as string,
  });

  res.status(200).json({
    success: true,
    message: "Doctors retrieved successfully",
    meta: result.meta,
    data: result.data,
  });
});

const getDoctorById = catchAsync(async (req: Request, res: Response) => {
  const result = await doctorService.getDoctorByIdService(
    req.params.id as string,
  );

  res.status(200).json({
    success: true,
    message: "Doctor retrieved successfully",
    data: result,
  });
});

const updateDoctor = catchAsync(async (req: Request, res: Response) => {
  const result = await doctorService.updateDoctorService(
    req.params.id as string,
    req.body,
  );
  res.status(200).json({
    success: true,
    message: "Doctor updated successfully",
    data: result,
  });
});

const deleteDoctor = catchAsync(async (req: Request, res: Response) => {
  const result = await doctorService.deleteDoctorService(
    req.params.id as string,
  );

  res.status(200).json({
    success: true,
    message: "Doctor deleted successfully",
    data: result,
  });
});

const getDoctorPatients = catchAsync(async (req: Request, res: Response) => {
  const result = await doctorService.getDoctorPatientsService(
    req.params.id as string,
    req.query,
  );

  res.status(200).json({
    success: true,
    message: "Doctor's patients retrieved successfully",
    meta: result.meta,
    data: result.data,
  });
});

export default {
  createDoctor,
  getAllDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
  getDoctorPatients,
};
