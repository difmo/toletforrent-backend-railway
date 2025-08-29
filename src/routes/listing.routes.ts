import { Router } from "express";
import { validate } from "../middlewares/validate.js";
import { searchSchema } from "../schemas/listing.schema.js";
import { search } from "../controllers/listing.controller.js";

const r = Router();
r.get("/search", validate(searchSchema), search);
export default r;
