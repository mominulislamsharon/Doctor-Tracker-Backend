import Doctor from "./doctor.model";
import { IDoctor } from "./doctor.interface";
import AppError from "../../utils/appError";
import Patient from "../patient/patient.model";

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

const getAllDoctorsService = async (query: {
  page: number;
  limit: number;
  search?: string;
  specialization?: string;
  dateFrom?: string;
  dateTo?: string;
}) => {
  const { page, limit, search, specialization, dateFrom, dateTo } = query;

  const filter: any = {};

  if (search) {
    const searchRegex = new RegExp(
      search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      "i",
    );

    filter.$or = [
      { name: searchRegex },
      { specialization: searchRegex },
      { hospital: searchRegex },
    ];
  }

  if (specialization) {
    filter.specialization = specialization;
  }

  if (dateFrom || dateTo) {
    filter.createdAt = {};

    if (dateFrom) {
      filter.createdAt.$gte = new Date(dateFrom);
    }

    if (dateTo) {
      const endDate = new Date(dateTo);
      endDate.setUTCHours(23, 59, 59, 999);

      filter.createdAt.$lte = endDate;
    }
  }

  const skip = (page - 1) * limit;

  const result = await Doctor.find(filter)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const totalDoctors = await Doctor.countDocuments(filter);

  return {
    meta: {
      page,
      limit,
      totalDoctors,
      totalPages: Math.ceil(totalDoctors / limit),
    },
    data: result,
  };
};

const getDoctorByIdService = async (id: string) => {
  const result = await Doctor.findById(id);

  if (!result) {
    throw new AppError("Doctor not found", 404);
  }

  return result;
};

const updateDoctorService = async (id: string, payload: Partial<IDoctor>) => {
  const existingDoctor = await Doctor.findById(id);

  if (!existingDoctor) {
    throw new AppError("Doctor not found", 404);
  }

  if (payload.email) {
    const emailExists = await Doctor.findOne({
      email: payload.email,
      _id: { $ne: id },
    });

    if (emailExists) {
      throw new AppError("Doctor with this email already exists", 409);
    }
  }

  const result = await Doctor.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });

  return result;
};

const deleteDoctorService = async (id: string) => {
  const doctor = await Doctor.findById(id);

  if (!doctor) {
    throw new AppError("Doctor not found", 404);
  }

  const totalPatients = await Patient.countDocuments({
    doctor: id,
  });

  if (totalPatients > 0) {
    throw new AppError(
      "Cannot delete this doctor because patients are assigned to this doctor",
      409,
    );
  }

  const result = await Doctor.findByIdAndDelete(id);

  return result;
};

const getDoctorPatientsService = async (id: string, query: any) => {
  const doctorExists = await Doctor.findById(id);

  if (!doctorExists) {
    throw new AppError("Doctor not found", 404);
  }

  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;

  const [patients, totalPatients] = await Promise.all([
    Patient.find({ doctor: id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Patient.countDocuments({ doctor: id }),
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

export default {
  createDoctorService,
  getAllDoctorsService,
  getDoctorByIdService,
  updateDoctorService,
  deleteDoctorService,
  getDoctorPatientsService,
};
