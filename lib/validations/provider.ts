import * as z from "zod";

export const ProviderValidation = z.object({
  user: z.string().optional(),
  image: z.string().optional(),
  providerName: z
    .string()
    .min(3, { message: "Minimum 3 characters." })
    .max(30, { message: "Maximum 30 characters." }),
  // user: z.instanceof(),
  address1: z.string(),
  address2: z.string().optional(),
  city: z.string(),
  province: z.string(),
  postal: z.string(),
  lat: z.number().optional(),
  lon: z.number().optional(),
  keywords: z.string().optional(),
  about: z
    .string()
    .min(3, { message: "Minimum 3 characters." })
    .max(1000, { message: "Maximum 1000 characters." }),
  licenseState: z.string().optional(),
  licenseInfo: z.string().optional(),
  website: z.string().optional(),
  amenities: z.array(z.string()).optional(),
  conditions: z.array(z.string()).optional(),
  services: z.array(z.string()).optional(),
  insurance: z.array(z.string()).optional(),
  approved: z.boolean().optional(),
});

export const ProviderAdminValidation = z.object({
  keywords: z.string().optional(),
  licenseState: z.string().optional(),
  licenseInfo: z.string().optional(),
  approved: z.boolean().default(false),
  backgroundCheck: z.boolean().default(false),
  licenseVerified: z.boolean().default(false),
});