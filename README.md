[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT) [![NVIDIA NIM](https://img.shields.io/badge/NVIDIA-NIM-76B900?logo=nvidia&logoColor=white)](https://build.nvidia.com) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/HayreBuilds/oracle/pulls)

# ORACLE — Climate Intelligence & Disaster Preparedness Platform

> Physics-based AI climate intelligence for insurers, governments, and agricultural enterprises.

ORACLE combines FourCastNet's operational meteorology with AI reasoning, satellite analysis, and physics-accurate simulation to deliver climate risk assessments, scenario projections, and disaster preparedness intelligence.

## Features

- **FourCastNet Weather Modeling** — Global atmospheric dynamics prediction (operational meteorology grade)
- **Satellite Image Analysis** — LLaMA-Vision reads deforestation, flood extent, wildfire spread
- **Physics Simulation Video** — Cosmos3-Nano renders climate scenarios visually
- **Risk Assessment** — Nemotron-Ultra reasons across FourCastNet + historical data
- **Multilingual Emergency Alerts** — RIVA translate + Magpie TTS broadcast warnings
- **Interactive Risk Dashboards** — Insurance pricing models, crop planning, evacuation routes

## Tech Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS + Vite + Recharts
- **Backend**: Node.js + Express + TypeScript
- **Maps**: Leaflet.js for geospatial visualization
- **AI**: 12 NVIDIA NIM endpoints

## Quick Start

```bash
git clone https://github.com/HayreBuilds/oracle.git
cd oracle
cp .env.example .env

cd backend && npm install
cd ../frontend && npm install

cd backend && npm run dev
cd ../frontend && npm run dev
```

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/climate/forecast` | Run FourCastNet atmospheric prediction |
| POST | `/api/risk/assess` | Full climate risk assessment for location |
| POST | `/api/satellite/analyze` | Analyze satellite imagery |
| POST | `/api/simulate/scenario` | Generate climate scenario video |
| POST | `/api/alert/broadcast` | Generate multilingual emergency alerts |
| GET | `/api/risk/:id/report` | Get risk assessment report |

## NVIDIA Endpoints Used

- `fourcastnet` — Global atmospheric dynamics prediction
- `cosmos3-nano` — Physics-accurate climate scenario video
- `cosmos-transfer1-7b` — Visual simulation transformation
- `llama-3.2-90b-vision-instruct` — Satellite imagery analysis
- `paligemma` — Weather chart interpretation
- `nemotron-3-ultra-550b-a55b` — Cross-domain climate reasoning
- `nv-embedqa-e5-v5` — Climate literature semantic search
- `llama-nemotron-embed-1b-v2` — Multilingual retrieval
- `parakeet-ctc-asr` — Field audio transcription
- `riva-translate-4b-instruct` — Emergency alert localization
- `magpie-tts-zeroshot` — Audio warning broadcast
- `gliner-pii` — Population data protection

## License

MIT
