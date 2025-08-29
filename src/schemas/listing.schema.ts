import { z } from "zod";
export const searchSchema = z.object({
  query: z.object({
    q: z.string().optional(),
    city: z.string().optional(),
    minRent: z.coerce.number().optional(),
    maxRent: z.coerce.number().optional(),
    bhk: z.coerce.number().optional(),
    type: z.enum(["APARTMENT", "HOUSE", "ROOM", "PG", "HOSTEL"]).optional(),
    furnishing: z.enum(["UNFURNISHED", "SEMI_FURNISHED", "FULLY_FURNISHED"]).optional(),
    page: z.coerce.number().default(1),
    pageSize: z.coerce.number().default(12),
    sort: z.enum(["NEWEST", "RENT_ASC", "RENT_DESC"]).default("NEWEST"),
    lat: z.coerce.number().optional(),
    lng: z.coerce.number().optional(),
    radiusKm: z.coerce.number().optional()
  })
});
