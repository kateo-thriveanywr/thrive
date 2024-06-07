import * as z from "zod";

export const ProviderValidation = z.object({
  user: z.string().optional(),
  image: z.string().url().optional(),
  providerName: z
    .string()
    .min(3, { message: "Minimum 3 characters." })
    .max(30, { message: "Maximum 30 characters." }),
  // user: z.instanceof(),
  address1: z.string(),
  address2: z.string(),
  city: z.string(),
  province: z.string(),
  postal: z.string(),
  keywords: z.string(),
  about: z
    .string()
    .min(3, { message: "Minimum 3 characters." })
    .max(1000, { message: "Maximum 1000 characters." }),
  licenseInfo: z.string(),
  website: z.string(),
  amenities: z.array(z.string()).optional(),
  conditions: z.array(z.string()).optional(),
  services: z.array(z.string()).optional(),
});
