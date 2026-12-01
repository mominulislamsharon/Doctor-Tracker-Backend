import Doctor from "../doctor/doctor.model";
import Patient from "../patient/patient.model";

const getDashboardSummeryService = async () => {
  const [totalDoctors, totalPatients] = await Promise.all([
    Doctor.countDocuments(),
    Patient.countDocuments(),
  ]);

  return {
    totalDoctors,
    totalPatients,
  };
};

const getDoctorStatisticsService = async () => {
  const result = await Doctor.aggregate([
    {
      $lookup: {
        from: "patients",
        localField: "_id",
        foreignField: "doctor",
        as: "patients",
      },
    },
    {
      $project: {
        name: 1,
        specialization: 1,
        totalPatients: { $size: "$patients" },
      },
    },
  ]);

  return result;
};

export const DashboardServices = {
  getDashboardSummeryService,
  getDoctorStatisticsService,
};
