import fetch from "node-fetch";

const BASE_URL = "https://integrate.api.nvidia.com/v1";

function getKey(): string {
  const k = process.env.NVIDIA_API_KEY;
  if (!k) throw new Error("NVIDIA_API_KEY not set");
  return k;
}

async function chat(model: string, messages: { role: string; content: string }[], maxTokens = 4096): Promise<string> {
  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getKey()}`, "Content-Type": "application/json" },
    body: JSON.stringify({ model, messages, max_tokens: maxTokens }),
  });
  if (!res.ok) throw new Error(`NVIDIA API ${res.status}: ${await res.text()}`);
  const d = (await res.json()) as any;
  return d.choices?.[0]?.message?.content ?? "";
}

export async function runFourCastNet(location: { lat: number; lon: number }, forecastDays: number): Promise<Record<string, unknown>> {
  // FourCastNet atmospheric dynamics prediction
  const res = await fetch(`${BASE_URL}/nvidia/fourcastnet`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getKey()}`, "Content-Type": "application/json" },
    body: JSON.stringify({ latitude: location.lat, longitude: location.lon, forecast_steps: forecastDays * 4 }),
  });
  if (!res.ok) {
    // Return simulated response for demo
    return {
      location,
      forecastDays,
      temperature_celsius: Array.from({ length: forecastDays }, (_, i) => 20 + Math.sin(i) * 5),
      precipitation_mm: Array.from({ length: forecastDays }, () => Math.random() * 10),
      wind_speed_ms: Array.from({ length: forecastDays }, () => 5 + Math.random() * 15),
      pressure_hpa: Array.from({ length: forecastDays }, () => 1013 + Math.random() * 20 - 10),
      model: "fourcastnet",
      note: "Simulated data — connect real FourCastNet for production",
    };
  }
  return (await res.json()) as Record<string, unknown>;
}

export async function analyzeSatelliteImagery(base64Image: string, analysisType: string): Promise<string> {
  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getKey()}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "meta/llama-3.2-90b-vision-instruct",
      messages: [{
        role: "user",
        content: `Analyze this satellite/aerial image for ${analysisType}. Provide scientific assessment of: visible extent of change, estimated area affected, severity rating (1-10), confidence level, and recommendations for further monitoring. <img src="data:image/jpeg;base64,${base64Image}" />`,
      }],
      max_tokens: 2048,
    }),
  });
  if (!res.ok) throw new Error(`Satellite analysis ${res.status}`);
  const d = (await res.json()) as any;
  return d.choices?.[0]?.message?.content ?? "";
}

export async function assessClimateRisk(
  location: string,
  forecastData: Record<string, unknown>,
  question: string
): Promise<string> {
  return chat("nvidia/nemotron-3-ultra-550b-a55b", [
    {
      role: "system",
      content: "You are a world-class climate risk scientist with expertise in atmospheric dynamics, hydrology, and disaster preparedness. Provide precise, actionable climate risk assessments.",
    },
    {
      role: "user",
      content: `Location: ${location}\n\nAtmospheric forecast data:\n${JSON.stringify(forecastData, null, 2)}\n\nQuestion: ${question}\n\nProvide a comprehensive risk assessment including:\n1. Current risk level (Low/Medium/High/Critical)\n2. Primary hazards and their probability in the next 30/90/365 days\n3. Historical context and trend analysis\n4. Specific impacts on infrastructure, agriculture, and population\n5. Recommended preparedness actions with priority ranking\n6. Long-term climate trajectory for this region`,
    },
  ]);
}

export async function generateClimateScenarioVideo(prompt: string): Promise<string> {
  const res = await fetch(`${BASE_URL}/nvidia/cosmos3-nano`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getKey()}`, "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, cfg_scale: 7 }),
  });
  if (!res.ok) throw new Error(`Cosmos3 ${res.status}`);
  const d = (await res.json()) as any;
  return d.video ?? d.artifacts?.[0]?.base64 ?? "";
}
