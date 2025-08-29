import { z } from "zod";
export const createPropertySchema = z.object({
  body: z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    type: z.enum(["APARTMENT", "HOUSE", "ROOM", "PG", "HOSTEL"]),
    bhk: z.number().int().optional(),
    bedrooms: z.number().int().optional(),
    bathrooms: z.number().int().optional(),
    furnishing: z.enum(["UNFURNISHED", "SEMI_FURNISHED", "FULLY_FURNISHED"]).optional(),
    carpetAreaSqFt: z.number().int().optional(),
    builtUpAreaSqFt: z.number().int().optional(),
    rent: z.number().int(),
    deposit: z.number().int().optional(),
    maintenance: z.number().int().optional(),
    availableFrom: z.string().datetime().optional(),
    address: z.object({
      line1: z.string(),
      line2: z.string().optional(),
      locality: z.string().optional(),
      city: z.string(),
      state: z.string(),
      country: z.string(),
      pincode: z.string().optional(),
      lat: z.number().optional(),
      lng: z.number().optional(),
    }),
    amenityIds: z.array(z.string()).optional(),
    imageUrls: z.array(z.string()).optional(),
  })
});
export const updatePropertySchema = createPropertySchema.partial();
