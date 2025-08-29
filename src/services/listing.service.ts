import { prisma } from "../config/prisma.js";

export async function searchListings(query: any) {
  const page = Number(query.page ?? 1);
  const pageSize = Number(query.pageSize ?? 12);
  const where: any = { status: "ACTIVE" };

  if (query.city) {
    where.address = { city: { contains: query.city, mode: "insensitive" }};
  }
  if (query.q) {
    where.OR = [
      { title: { contains: query.q, mode: "insensitive" }},
      { description: { contains: query.q, mode: "insensitive" }}
    ];
  }
  if (query.type) where.type = query.type;
  if (query.furnishing) where.furnishing = query.furnishing;
  if (query.bhk) where.bhk = Number(query.bhk);
  if (query.minRent || query.maxRent) {
    where.rent = {};
    if (query.minRent) where.rent.gte = Number(query.minRent);
    if (query.maxRent) where.rent.lte = Number(query.maxRent);
  }

  if (query.lat && query.lng && query.radiusKm) {
    const lat = Number(query.lat);
    const lng = Number(query.lng);
    const r = Number(query.radiusKm);
    const latMin = lat - (r / 110.574);
    const latMax = lat + (r / 110.574);
    const lngMin = lng - (r / (111.320 * Math.cos(lat * Math.PI/180)));
    const lngMax = lng + (r / (111.320 * Math.cos(lat * Math.PI/180)));
    where.address = {
      ...(where.address || {}),
      lat: { gte: latMin, lte: latMax },
      lng: { gte: lngMin, lte: lngMax },
    };
  }

  let orderBy: any = { listedAt: "desc" };
  if (query.sort === "RENT_ASC") orderBy = { rent: "asc" };
  if (query.sort === "RENT_DESC") orderBy = { rent: "desc" };

  const [items, total] = await Promise.all([
    prisma.property.findMany({
      where,
      skip: (page-1)*pageSize,
      take: pageSize,
      orderBy,
      include: { images: true, address: true, amenities: { include: { amenity: true }}},
    }),
    prisma.property.count({ where })
  ]);

  return { items, total, page, pageSize };
}
