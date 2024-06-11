import * as z from "zod";

export const UserValidation = z.object({
  image: z.string().url().min(1),
  fullName: z
    .string()
    .min(3, { message: "Minimum 3 characters." })
    .max(30, { message: "Maximum 30 characters." }),
  bio: z
    .string()
    .min(3, { message: "Minimum 3 characters." })
    .max(1000, { message: "Maximum 1000 characters." }),
  postal: z.string(),
  lat: z.number().optional(),
  lon: z.number().optional(),
});
