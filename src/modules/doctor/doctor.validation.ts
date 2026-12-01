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

export const updateDoctorValidationSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid doctor ID"),
  }),
  body: z
    .object({
      name: z.string().trim().min(2).optional(),

      specialization: z.string().trim().min(2).optional(),

      hospital: z.string().trim().min(2).optional(),

      phone: z.string().trim().min(5).optional(),

      email: z.string().trim().email().optional(),
    })
    .refine(
      (data) => Object.keys(data).length > 0,
      "At least one field must be provided to update the doctor",
    ),
});

export const deleteDoctorValidationSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid doctor ID"),
  }),
});

export const getDoctorPatientsValidationSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid doctor ID"),
  }),
  query: z.object({
    page: z.coerce.number().int().min(1).optional(),
    limit: z.coerce.number().int().min(1).max(100).optional(),
  }),
});
