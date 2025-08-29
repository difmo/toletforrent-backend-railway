import { Request, Response } from "express";
import env from "../config/env.js";
import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, env.UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});

export const uploader = multer({ storage });

export async function uploadSingle(req: Request, res: Response) {
  const file = (req as any).file;
  res.status(201).json({ url: `/uploads/${file.filename}` });
}

export async function uploadMultiple(req: Request, res: Response) {
  const files = (req as any).files as Express.Multer.File[];
  const urls = files.map(f => `/uploads/${f.filename}`);
  res.status(201).json({ urls });
}
