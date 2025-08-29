import { Router } from "express";
import { requireAuth } from "../middlewares/auth.js";
import { getProfile, updateProfile } from "../controllers/user.controller.js";

const r = Router();
r.get("/me", requireAuth, getProfile);
r.put("/me", requireAuth, updateProfile);
export default r;
