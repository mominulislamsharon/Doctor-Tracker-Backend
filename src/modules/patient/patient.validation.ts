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

export const PatientValidation = {
  createPatientValidationSchema,
};
