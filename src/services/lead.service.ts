import { prisma } from "../config/prisma.js";

export async function createLead(input: {
  propertyId: string; message?: string; userId?: string; email?: string; phone?: string; name?: string;
}) {
  const prop = await prisma.property.findUnique({ where: { id: input.propertyId }, include: { owner: true }});
  if (!prop) throw Object.assign(new Error("Property not found"), { status: 404 });

  const lead = await prisma.lead.create({
    data: {
      propertyId: input.propertyId,
      message: input.message,
      userId: input.userId,
      email: input.email,
      phone: input.phone,
      name: input.name,
    }
  });
  return lead;
}

export async function scheduleViewing(input: {
  leadId: string; scheduledAt: Date; notes?: string; userId: string;
}) {
  const lead = await prisma.lead.findUnique({ where: { id: input.leadId }, include: { property: true }});
  if (!lead) throw Object.assign(new Error("Lead not found"), { status: 404 });

  const viewing = await prisma.viewing.create({
    data: {
      leadId: input.leadId,
      scheduledAt: input.scheduledAt,
      notes: input.notes,
      createdBy: input.userId,
      attendeeId: input.userId,
    }
  });

  return viewing;
}
