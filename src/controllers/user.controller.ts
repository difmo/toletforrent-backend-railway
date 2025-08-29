import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";

export async function getProfile(req: Request, res: Response) {
  const user = await prisma.user.findUnique({ where: { id: req.user!.id }, select: {
    id: true, fullName: true, email: true, role: true, phone: true, avatarUrl: true, bio: true
  }});
  res.json({ user });
}

export async function updateProfile(req: Request, res: Response) {
  const user = await prisma.user.update({
    where: { id: req.user!.id },
    data: {
      fullName: req.body.fullName,
      phone: req.body.phone,
      avatarUrl: req.body.avatarUrl,
      bio: req.body.bio,
    },
    select: { id: true, fullName: true, email: true, role: true, phone: true, avatarUrl: true, bio: true }
  });
  res.json({ user });
}
