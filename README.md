# SmogShield — GenAI Household Clean-Air Assistant

SmogShield helps families and communities navigate severe winter smog and urban air pollution with personalized, budget-aware daily routines, indoor air quality hacks, sustainable alternatives, and transparent impact estimates.

## What It Does
- **Household Profile**: Captures city/locality (with browser geolocation), home type, commute mode, cooking fuel, budget, vulnerable members (children, elderly, asthma, pets), and custom notes—persisted in `localStorage`.
- **Live Indian NAQI Card**: Fetches live AQI from WAQI (`WAQI_TOKEN`) with colour-coded Indian AQI categories (`Good` through `Severe`) and graceful fallback to manual AQI override.
- **Structured AI Air Plan**: Uses Gemini (`gemini-2.5-flash` via `@google/genai`) with JSON schema mode + Zod validation + 1-shot repair retry to output Risk Summary, Daily Routine, Indoor Hacks (including DIY Corsi-Rosenthal box), Sustainable Alternatives, Community Actions, and Medical Warning Signs.
- **Impact Explainer**: Displays plain-language impact + approximate before/after exposure bars for every action.
- **"What If?" Simulator**: Transparent rule-based exposure & emissions calculator paired with Gemini plain-language explanations.
- **Streaming Follow-up Chat**: Context-grounded Q&A with a lightweight safety layer refusing off-topic queries.
- **Multilingual**: Full UI and AI output in **English**, **Hindi (हिन्दी)**, and **Kannada (ಕನ್ನಡ)**.
- **Share & Export**: Copy formatted plan for WhatsApp or print/save as PDF.
- **Offline Fallback**: Deterministic rule-based plan in `lib/fallback.ts` ensures the app never breaks when `GEMINI_API_KEY` is missing or failing.

## Architecture

```mermaid
flowchart LR
  User["Browser UI (Next.js App Router)"] -->|"GET /api/aqi"| AqiRoute["/api/aqi"]
  AqiRoute -->|"WAQI_TOKEN"| WAQI["WAQI Live API"]
  AqiRoute -.->|"Fallback"| ManualAQI["Manual City Preset"]

  User -->|"POST /api/plan"| PlanRoute["/api/plan"]
  PlanRoute -->|"GEMINI_API_KEY + Zod Schema"| Gemini["Gemini 2.5 Flash"]
  PlanRoute -.->|"Invalid JSON"| Repair["1-Shot Repair Prompt"]
  PlanRoute -.->|"Missing/Error"| Fallback["lib/fallback.ts"]

  User -->|"POST /api/whatif"| WhatIfRoute["/api/whatif"]
  WhatIfRoute --> Rules["lib/whatif.ts Rules"]
  WhatIfRoute --> Gemini

  User -->|"POST /api/chat (stream)"| ChatRoute["/api/chat"]
  ChatRoute --> Safety["Safety & Scope Filter"]
  Safety --> Gemini
```

## Setup Steps

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and add your keys:
   ```bash
   cp .env.example .env.local
   ```
3. **Run development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | Optional (uses offline fallback if omitted) | Server-side Google Gemini API key |
| `GEMINI_MODEL` | Optional (default: `gemini-2.5-flash`) | Gemini model identifier |
| `WAQI_TOKEN` | Optional (uses manual override if omitted) | World Air Quality Index API token |

## Prompt Design Notes (`lib/prompts.ts`)
- **Structured Sections**: Explicitly separates `ROLE`, `CONTEXT` (city, AQI, season/inversion awareness, household profile), `RULES`, `FEW_SHOT_EXAMPLES`, and `OUTPUT_SCHEMA`.
- **Budget & Vulnerability Grounding**: Forces zero-cost/DIY recommendations when `budget === "low"` and prioritizes children, elderly, and asthma safety.
- **Epistemic Guardrails**: Requires rounded approximate ranges (`~85–90%`), forbids fabricating clinical statistics or unverifiable citations, and escalates red-flag symptoms to a doctor.
- **Schema Reliability**: Uses `z.toJSONSchema(AirPlanSchema)` with Gemini JSON mode, validates with Zod, and runs a single repair prompt if validation fails.

## Limitations
- Approximate exposure percentages and What-If scores are heuristic educational estimates, not clinical measurements.
- Without `WAQI_TOKEN`, AQI defaults to city presets until manually adjusted.
- No user accounts or server-side database (profile is stored locally in `localStorage`).

## Deployment to Vercel
1. Push the repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Add `GEMINI_API_KEY`, `GEMINI_MODEL` (optional), and `WAQI_TOKEN` (optional) in **Project Settings → Environment Variables**.
4. Deploy—Next.js App Router route handlers run automatically as Vercel serverless functions.
