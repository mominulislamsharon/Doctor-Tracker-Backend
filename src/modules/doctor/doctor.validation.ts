import { z } from "zod";

export const createDoctorValidationSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2, "Name must be at least 2 characters"),

    specialization: z.string().trim().min(2, "Specialization is required"),

    hospital: z.string().trim().min(2, "Hospital is required"),

    phone: z.string().trim().min(5, "Phone number is required"),

    email: z.string().trim().email("Please provide a valid email"),
  }),
});
