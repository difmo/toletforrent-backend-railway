import { Request, Response } from "express";
import { loginUser, registerUser } from "../services/auth.service.js";
import { signAccessToken, verifyRefreshToken } from "../utils/jwt.js";
import { prisma } from "../config/prisma.js";

export async function register(req: Request, res: Response) {
  const { fullName, email, password, phone, role } = req.body;
  const data = await registerUser({ fullName, email, password, phone, role });
  res.status(201).json(data);
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const data = await loginUser({ email, password });
  res.json(data);
}

export async function me(req: Request, res: Response) {
  const userId = req.user!.id;
  const user = await prisma.user.findUnique({ where: { id: userId }, select: {
    id: true, fullName: true, email: true, role: true, phone: true, avatarUrl: true, bio: true
  }});
  res.json({ user });
}

export async function refresh(req: Request, res: Response) {
  const token = (req.headers["x-refresh-token"] as string) || req.body.refreshToken;
  if (!token) return res.status(400).json({ error: { message: "Missing refresh token" }});
  try {
    const decoded = verifyRefreshToken(token) as any;
    const user = await prisma.user.findUnique({ where: { id: decoded.id }});
    if (!user) return res.status(401).json({ error: { message: "Invalid refresh token" }});
    const accessToken = signAccessToken({ id: user.id, role: user.role });
    res.json({ accessToken });
  } catch {
    return res.status(401).json({ error: { message: "Invalid refresh token" }});
  }
}

export async function logout(_req: Request, res: Response) {
  res.json({ ok: true });
}
