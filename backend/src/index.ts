import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

dotenv.config();

import climateRoutes from "./routes/climate";
import riskRoutes from "./routes/risk";
import satelliteRoutes from "./routes/satellite";

const app = express();
const PORT = parseInt(process.env.PORT ?? "3001");

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({ origin: process.env.CORS_ORIGIN ?? "*", credentials: true }));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("combined"));
app.use("/api/", rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

app.use("/api/climate", climateRoutes);
app.use("/api/risk", riskRoutes);
app.use("/api/satellite", satelliteRoutes);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "ORACLE API", version: "1.0.0", nvidia_key: !!process.env.NVIDIA_API_KEY });
});

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(`\n🌍 ORACLE API running on port ${PORT}`);
  console.log(`   NVIDIA Key: ${process.env.NVIDIA_API_KEY ? "✓ Configured" : "✗ Missing"}\n`);
});

export default app;
