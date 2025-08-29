import { Router } from "express";
import authRoutes from "./auth.routes.js";
import propertyRoutes from "./property.routes.js";
import listingRoutes from "./listing.routes.js";
import leadRoutes from "./lead.routes.js";
import userRoutes from "./user.routes.js";
import amenityRoutes from "./amenity.routes.js";
import uploadRoutes from "./upload.routes.js";

const r = Router();
r.use("/auth", authRoutes);
r.use("/users", userRoutes);
r.use("/properties", propertyRoutes);
r.use("/listings", listingRoutes);
r.use("/leads", leadRoutes);
r.use("/amenities", amenityRoutes);
r.use("/uploads", uploadRoutes);
export default r;
