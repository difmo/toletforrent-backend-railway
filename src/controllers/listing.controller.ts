import { Request, Response } from "express";
import { searchListings } from "../services/listing.service.js";

export async function search(req: Request, res: Response) {
  const data = await searchListings(req.query);
  res.json(data);
}
