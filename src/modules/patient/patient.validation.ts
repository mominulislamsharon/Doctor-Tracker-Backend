import { z } from "zod";

const createPatientValidationSchema = z.object({
  body: z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    age: z.number().min(1).max(80),
    gender: z.enum(["Male", "Female", "Other"]),
    phone: z.string().min(5, "Invalid phone number"),
    condition: z.string().min(2, "Condition is required"),
    doctor: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid doctor ID"),
  }),
});

const getAllPatientsValidationSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).optional(),
    limit: z.coerce.number().int().min(1).max(100).optional(),
    search: z.string().optional(),
    condition: z.string().optional(),
    dateFrom: z.string().optional(),
    dateTo: z.string().optional(),
  }),
});

const getSinglePatientValidationSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid patient ID"),
  }),
});

const updatePatientValidationSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    age: z.number().min(1).max(80).optional(),
    gender: z.enum(["Male", "Female", "Other"]).optional(),
    phone: z.string().min(5).optional(),
    condition: z.string().min(2).optional(),
    doctor: z
      .string()
      .regex(/^[0-9a-fA-F]{24}$/, "Invalid doctor ID")
      .optional(),
  }),
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid patient ID"),
  }),
});

export const PatientValidation = {
  createPatientValidationSchema,
  getAllPatientsValidationSchema,
  getSinglePatientValidationSchema,
  updatePatientValidationSchema,
};
