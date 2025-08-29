import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";

export async function listAmenities(_req: Request, res: Response) {
  const items = await prisma.amenity.findMany({ orderBy: { name: "asc" }});
  res.json({ items });
}
