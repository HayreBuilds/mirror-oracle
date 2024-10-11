import { Router, Request, Response } from "express";
import { runFourCastNet } from "../services/nvidia";

const router = Router();

// POST /api/climate/forecast
router.post("/forecast", async (req: Request, res: Response) => {
  try {
    const { lat, lon, location, forecastDays = 14 } = req.body;
    if (!lat || !lon) return res.status(400).json({ error: "lat and lon required" });

    const forecast = await runFourCastNet({ lat, lon }, Math.min(forecastDays, 30));

    res.json({
      success: true,
      location: location ?? `${lat},${lon}`,
      coordinates: { lat, lon },
      forecastDays,
      forecast,
      model: "fourcastnet",
      generatedAt: new Date().toISOString(),
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/climate/locations - Popular monitoring locations
router.get("/locations", (_req: Request, res: Response) => {
  res.json({
    locations: [
      { name: "Miami, FL", lat: 25.7617, lon: -80.1918, riskLevel: "High", primaryRisk: "Hurricane/Sea Level" },
      { name: "Phoenix, AZ", lat: 33.4484, lon: -112.0740, riskLevel: "High", primaryRisk: "Extreme Heat/Drought" },
      { name: "New Orleans, LA", lat: 29.9511, lon: -90.0715, riskLevel: "Critical", primaryRisk: "Flooding/Storm Surge" },
      { name: "Los Angeles, CA", lat: 34.0522, lon: -118.2437, riskLevel: "High", primaryRisk: "Wildfire/Drought" },
      { name: "Dhaka, Bangladesh", lat: 23.8103, lon: 90.4125, riskLevel: "Critical", primaryRisk: "Flooding/Cyclone" },
      { name: "Lagos, Nigeria", lat: 6.5244, lon: 3.3792, riskLevel: "High", primaryRisk: "Coastal Flooding" },
      { name: "Mumbai, India", lat: 19.0760, lon: 72.8777, riskLevel: "High", primaryRisk: "Monsoon/Sea Level Rise" },
    ],
  });
});

export default router;
