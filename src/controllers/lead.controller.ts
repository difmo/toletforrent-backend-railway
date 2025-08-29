import { Request, Response } from "express";
import * as svc from "../services/lead.service.js";

export async function create(req: Request, res: Response) {
  const userId = req.user?.id;
  const lead = await svc.createLead({ ...req.body, userId });
  res.status(201).json({ lead });
}

export async function schedule(req: Request, res: Response) {
  const viewing = await svc.scheduleViewing({
    leadId: req.body.leadId,
    scheduledAt: new Date(req.body.scheduledAt),
    notes: req.body.notes,
    userId: req.user!.id
  });
  res.status(201).json({ viewing });
}
