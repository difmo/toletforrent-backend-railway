import { prisma } from "../config/prisma.js";

async function main() {
  const amenities = [
    "WiFi","Parking","Air Conditioning","Power Backup","24x7 Security",
    "Lift","Gym","Swimming Pool","CCTV","Gated Society","Furnished Kitchen",
    "Pet Friendly","Balcony","Garden","Play Area","Fire Safety"
  ];
  for (const name of amenities) {
    await prisma.amenity.upsert({ where: { name }, update: {}, create: { name } });
  }

  const cities = [
    { name: "Lucknow", state: "Uttar Pradesh", lat: 26.8467, lng: 80.9462, weight: 10 },
    { name: "Delhi", state: "Delhi", lat: 28.6139, lng: 77.2090, weight: 20 },
    { name: "Mumbai", state: "Maharashtra", lat: 19.0760, lng: 72.8777, weight: 20 },
    { name: "Bengaluru", state: "Karnataka", lat: 12.9716, lng: 77.5946, weight: 15 },
    { name: "Pune", state: "Maharashtra", lat: 18.5204, lng: 73.8567, weight: 12 }
  ];
  for (const c of cities) {
    await prisma.city.upsert({ where: { name: c.name }, update: c, create: c });
  }
  console.log("Seed complete");
}

main().catch(e => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
