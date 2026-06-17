import { Router, Request, Response } from "express";
import multer from "multer";
import fs from "fs";
import { analyzeSatelliteImagery } from "../services/nvidia";

const router = Router();
const upload = multer({ dest: "./uploads", limits: { fileSize: 50 * 1024 * 1024 } });

// POST /api/satellite/analyze
router.post("/analyze", upload.single("image"), async (req: Request, res: Response) => {
  try {
    if (!req.file && !req.body.base64Image) return res.status(400).json({ error: "Image required" });

    const analysisType = req.body.analysisType ?? "flood extent, vegetation health, and urban development changes";

    let base64: string;
    if (req.file) {
      base64 = fs.readFileSync(req.file.path).toString("base64");
      fs.unlinkSync(req.file.path);
    } else {
      base64 = req.body.base64Image.replace(/^data:image\/[a-z]+;base64,/, "");
    }

    const analysis = await analyzeSatelliteImagery(base64, analysisType);
    res.json({ success: true, analysisType, analysis, model: "llama-3.2-90b-vision-instruct" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
