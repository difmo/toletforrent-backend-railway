import { Router } from "express";
import { validate } from "../middlewares/validate.js";
import { createLeadSchema, scheduleViewingSchema } from "../schemas/lead.schema.js";
import { create, schedule } from "../controllers/lead.controller.js";
import { requireAuth } from "../middlewares/auth.js";

const r = Router();
r.post("/", validate(createLeadSchema), create);
r.post("/schedule", requireAuth, validate(scheduleViewingSchema), schedule);
export default r;
