import { Router, Request, Response } from "express";
import { runFourCastNet, assessClimateRisk } from "../services/nvidia";

const router = Router();

// POST /api/risk/assess
router.post("/assess", async (req: Request, res: Response) => {
  try {
    const { location, lat, lon, question } = req.body;
    if (!location || !lat || !lon) return res.status(400).json({ error: "location, lat, lon required" });

    // Get forecast data first
    const forecast = await runFourCastNet({ lat, lon }, 14);

    // Assess risk with Nemotron-Ultra
    const assessment = await assessClimateRisk(
      location,
      forecast,
      question ?? `What are the climate risks for ${location} over the next 10 years?`
    );

    res.json({
      success: true,
      location,
      coordinates: { lat, lon },
      forecastData: forecast,
      riskAssessment: assessment,
      models: ["fourcastnet", "nemotron-3-ultra-550b-a55b"],
      generatedAt: new Date().toISOString(),
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
