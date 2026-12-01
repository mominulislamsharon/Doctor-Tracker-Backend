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

const getAllPatientsService = async (query: any) => {
  const { page = 1, limit = 10, search, condition, dateFrom, dateTo } = query;

  const skip = (page - 1) * limit;

  const filter: any = {};

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { phone: { $regex: search, $options: "i" } },
      { condition: { $regex: search, $options: "i" } },
    ];
  }

  if (condition) {
    filter.condition = { $regex: condition, $options: "i" };
  }

  if (dateFrom || dateTo) {
    filter.createdAt = {};

    if (dateFrom) {
      filter.createdAt.$gte = new Date(dateFrom);
    }

    if (dateTo) {
      const endDate = new Date(dateTo);
      endDate.setHours(23, 59, 59, 999);
      filter.createdAt.$lte = endDate;
    }
  }

  const [patients, totalPatients] = await Promise.all([
    Patient.find(filter)
      .populate("doctor", "name specialization hospital")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Patient.countDocuments(filter),
  ]);

  return {
    meta: {
      page,
      limit,
      totalPatients,
      totalPages: Math.ceil(totalPatients / limit),
    },
    data: patients,
  };
};

const getSinglePatientService = async (id: string) => {
  const result = await Patient.findById(id).populate(
    "doctor",
    "name specialization hospital",
  );

  if (!result) {
    throw new AppError("Patient not found", 404);
  }

  return result;
};

const updatePatientService = async (id: string, payload: Partial<IPatient>) => {
  const patientExists = await Patient.findById(id);

  if (!patientExists) {
    throw new AppError("Patient not found", 404);
  }

  if (payload.doctor) {
    const doctorExists = await Doctor.findById(payload.doctor);

    if (!doctorExists) {
      throw new AppError("Doctor not found", 404);
    }
  }

  const result = await Patient.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  }).populate("doctor", "name specialization hospital");

  return result;
};

const deletePatientService = async (id: string) => {
  const result = await Patient.findByIdAndDelete(id);

  if (!result) {
    throw new AppError("Patient not found", 404);
  }

  return result;
};

export const PatientServices = {
  createPatientService,
  getAllPatientsService,
  getSinglePatientService,
  updatePatientService,
  deletePatientService,
};
