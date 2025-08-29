import { Router } from "express";
import { validate } from "../middlewares/validate.js";
import { createPropertySchema } from "../schemas/property.schema.js";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import { create, getOne, listMine, remove, update } from "../controllers/property.controller.js";

const r = Router();
r.post("/", requireAuth, requireRole("OWNER","ADMIN"), validate(createPropertySchema), create);
r.get("/mine", requireAuth, requireRole("OWNER","ADMIN"), listMine);
r.get("/:id", getOne);
r.put("/:id", requireAuth, requireRole("OWNER","ADMIN"), update);
r.delete("/:id", requireAuth, requireRole("OWNER","ADMIN"), remove);
export default r;
