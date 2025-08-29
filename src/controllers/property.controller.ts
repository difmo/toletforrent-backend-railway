import { Request, Response } from "express";
import * as svc from "../services/property.service.js";

export async function create(req: Request, res: Response) {
  const property = await svc.createProperty(req.user!.id, req.body);
  res.status(201).json({ property });
}

export async function update(req: Request, res: Response) {
  const property = await svc.updateProperty(req.user!.id, req.params.id, req.body);
  res.json({ property });
}

export async function getOne(req: Request, res: Response) {
  const property = await svc.getProperty(req.params.id);
  if (!property) return res.status(404).json({ error: { message: "Not found" }});
  res.json({ property });
}

export async function listMine(req: Request, res: Response) {
  const page = Number(req.query.page ?? 1);
  const pageSize = Number(req.query.pageSize ?? 12);
  const data = await svc.listMyProperties(req.user!.id, page, pageSize);
  res.json(data);
}

export async function remove(req: Request, res: Response) {
  const data = await svc.deleteProperty(req.user!.id, req.params.id);
  res.json(data);
}
