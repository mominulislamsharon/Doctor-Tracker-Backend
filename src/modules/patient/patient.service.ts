import AppError from "../../utils/appError";
import Doctor from "../doctor/doctor.model";
import { IPatient } from "./patient.interface";
import Patient from "./patient.model";

const createPatientService = async (payload: IPatient) => {
  const doctorExists = await Doctor.findById(payload.doctor);

  if (!doctorExists) {
    throw new AppError("Doctor not found", 404);
  }

  const result = await Patient.create(payload);

  return result;
};

export const PatientServices = {
  createPatientService,
};
