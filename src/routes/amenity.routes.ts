import { Router } from "express";
import { listAmenities } from "../controllers/amenity.controller.js";

const r = Router();
r.get("/", listAmenities);
export default r;
