import { prisma } from "../config/prisma.js";

export async function createProperty(ownerId: string, input: any) {
  const address = await prisma.address.create({ data: { ...input.address } });
  const property = await prisma.property.create({
    data: {
      ownerId,
      title: input.title,
      description: input.description,
      type: input.type,
      bhk: input.bhk,
      bedrooms: input.bedrooms,
      bathrooms: input.bathrooms,
      furnishing: input.furnishing,
      carpetAreaSqFt: input.carpetAreaSqFt,
      builtUpAreaSqFt: input.builtUpAreaSqFt,
      rent: input.rent,
      deposit: input.deposit,
      maintenance: input.maintenance,
      availableFrom: input.availableFrom ? new Date(input.availableFrom) : undefined,
      addressId: address.id,
      amenities: input.amenityIds ? {
        create: input.amenityIds.map((aid: string) => ({
          amenity: { connect: { id: aid }}
        }))
      } : undefined,
      images: input.imageUrls ? {
        create: input.imageUrls.map((url: string, idx: number) => ({ url, order: idx }))
      } : undefined
    },
    include: { address: true, images: true, amenities: { include: { amenity: true }}}
  });
  return property;
}

export async function updateProperty(ownerId: string, id: string, input: any) {
  const existing = await prisma.property.findUnique({ where: { id }});
  if (!existing) throw Object.assign(new Error("Not found"), { status: 404 });
  if (existing.ownerId !== ownerId) throw Object.assign(new Error("Forbidden"), { status: 403 });
  if (input.address) {
    await prisma.address.update({ where: { id: existing.addressId }, data: input.address });
  }
  const property = await prisma.property.update({
    where: { id },
    data: {
      title: input.title,
      description: input.description,
      type: input.type,
      bhk: input.bhk,
      bedrooms: input.bedrooms,
      bathrooms: input.bathrooms,
      furnishing: input.furnishing,
      carpetAreaSqFt: input.carpetAreaSqFt,
      builtUpAreaSqFt: input.builtUpAreaSqFt,
      rent: input.rent,
      deposit: input.deposit,
      maintenance: input.maintenance,
      availableFrom: input.availableFrom ? new Date(input.availableFrom) : undefined,
    },
    include: { address: true }
  });
  return property;
}

export async function getProperty(id: string) {
  return prisma.property.findUnique({
    where: { id },
    include: {
      address: true,
      images: true,
      amenities: { include: { amenity: true }},
      owner: { select: { id: true, fullName: true, phone: true, email: true }}
    }
  });
}

export async function listMyProperties(ownerId: string, page: number, pageSize: number) {
  const [items, total] = await Promise.all([
    prisma.property.findMany({ where: { ownerId }, skip: (page-1)*pageSize, take: pageSize, orderBy: { createdAt: "desc" }}),
    prisma.property.count({ where: { ownerId }})
  ]);
  return { items, total, page, pageSize };
}

export async function deleteProperty(ownerId: string, id: string) {
  const existing = await prisma.property.findUnique({ where: { id }});
  if (!existing) throw Object.assign(new Error("Not found"), { status: 404 });
  if (existing.ownerId !== ownerId) throw Object.assign(new Error("Forbidden"), { status: 403 });
  await prisma.property.delete({ where: { id }});
  return { ok: true };
}
