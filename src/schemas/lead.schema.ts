import { z } from "zod";
export const createLeadSchema = z.object({
  body: z.object({
    propertyId: z.string(),
    message: z.string().optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    name: z.string().optional(),
  })
});
export const scheduleViewingSchema = z.object({
  body: z.object({
    leadId: z.string(),
    scheduledAt: z.string().datetime(),
    notes: z.string().optional()
  })
});
