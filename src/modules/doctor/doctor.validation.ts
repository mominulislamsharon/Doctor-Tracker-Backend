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

export const getAllDoctorsValidationSchema = z.object({
  query: z.object({
    page: z.string().regex(/^\d+$/).optional(),
    limit: z.string().regex(/^\d+$/).optional(),
    search: z.string().optional(),
    specialization: z.string().optional(),
    dateFrom: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .optional(),
    dateTo: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .optional(),
  }),
});

export const getDoctorByIdValidationSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid doctor ID"),
  }),
});
