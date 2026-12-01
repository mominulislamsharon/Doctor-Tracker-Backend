import Doctor from "./doctor.model";
import { IDoctor } from "./doctor.interface";
import AppError from "../../utils/appError";

const createDoctorService = async (payload: IDoctor) => {
  const existingDoctor = await Doctor.findOne({
    email: payload.email,
  });

  if (existingDoctor) {
    throw new AppError("Doctor with this email already exists", 409);
  }

  const result = await Doctor.create(payload);

  return result;
};

export default {
  createDoctorService,
};
