import { Router } from "express";
import { uploader, uploadMultiple, uploadSingle } from "../controllers/upload.controller.js";
import { requireAuth } from "../middlewares/auth.js";

const r = Router();
r.post("/single", requireAuth, uploader.single("file"), uploadSingle);
r.post("/multiple", requireAuth, uploader.array("files", 10), uploadMultiple);
export default r;
