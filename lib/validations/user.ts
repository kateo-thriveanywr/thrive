import * as z from "zod";

export const UserValidation = z.object({
  image: z.string().optional(),
  fullName: z
    .string()
    .optional(),
    //.min(3, { message: "Minimum 3 characters." })
    //.max(70, { message: "Maximum 70 characters." }),
  bio: z
    .string()
    .min(3, { message: "Minimum 3 characters." })
    .max(2000, { message: "Maximum 2000 characters." }),
  postal: z.string(),
  termsAgreed: z.boolean(),
  lat: z.number().optional(),
  lon: z.number().optional(),
});
