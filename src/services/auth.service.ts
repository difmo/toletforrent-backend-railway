import { prisma } from "../config/prisma.js";
import { comparePassword, hashPassword } from "../utils/password.js";
import { signAccessToken, signRefreshToken } from "../utils/jwt.js";

export async function registerUser(input: {
  fullName: string; email: string; password: string; phone?: string; role?: "USER"|"OWNER";
}) {
  const existing = await prisma.user.findUnique({ where: { email: input.email }});
  if (existing) throw Object.assign(new Error("Email already in use"), { status: 409 });
  const hash = await hashPassword(input.password);
  const user = await prisma.user.create({
    data: {
      fullName: input.fullName,
      email: input.email,
      passwordHash: hash,
      phone: input.phone,
      role: input.role ?? "USER"
    },
  });
  const accessToken = signAccessToken({ id: user.id, role: user.role });
  const refreshToken = signRefreshToken({ id: user.id, role: user.role });
  return { user, accessToken, refreshToken };
}

export async function loginUser(input: { email: string; password: string; }) {
  const user = await prisma.user.findUnique({ where: { email: input.email }});
  if (!user) throw Object.assign(new Error("Invalid credentials"), { status: 401 });
  const ok = await comparePassword(input.password, user.passwordHash);
  if (!ok) throw Object.assign(new Error("Invalid credentials"), { status: 401 });
  const accessToken = signAccessToken({ id: user.id, role: user.role });
  const refreshToken = signRefreshToken({ id: user.id, role: user.role });
  return { user, accessToken, refreshToken };
}
