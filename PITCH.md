# SmogShield — Pitch

## Problem
Every winter, millions of families across Indian cities face AQI levels above 300–400 ("Very Poor" to "Severe"). Existing AQI apps only show a number and generic advice like *"stay indoors"*—which is unhelpful for a low-budget family in a leaky apartment, a daily two-wheeler commuter, or a household with a 5-year-old and elderly parents.

## Solution
**SmogShield** is a GenAI-powered household clean-air assistant that turns live AQI data and a 30-second household profile into an actionable, budget-aware protection plan—available in **English, Hindi, and Kannada**, with an interactive **"What If?" simulator**, **before/after exposure meters**, and a **context-aware follow-up chat**.

## How the Prompt Works
1. **Rich Context Injection (`lib/prompts.ts`)**: Combines live Indian NAQI severity, seasonal temperature-inversion context, home type, commute, cooking fuel, budget, and vulnerable members.
2. **Few-Shot Grounding & Guardrails**: Teaches the model exact approximate-impact phrasing (`~85–90% reduction, approximate estimate`), forbids fabricated statistics, enforces budget realism (e.g., DIY Corsi-Rosenthal boxes for low budgets), and escalates medical red flags.
3. **Structured Output + Self-Healing**: Uses Gemini 2.5 Flash JSON Schema mode (`z.toJSONSchema`) validated by Zod, with an automatic 1-shot repair retry and deterministic offline fallback (`lib/fallback.ts`) so the experience never fails.

## Impact
- **Actionable for every income level**: Surfaces ₹0–₹2,000 DIY hacks alongside commercial purifiers.
- **Behavioural clarity**: The Impact Explainer and "What If?" simulator show *why* timing commutes away from dawn/dusk inversions or switching cooking fuel matters.
- **Community multiplier**: One-click WhatsApp sharing and RWA action checklists help neighbourhoods curb open waste burning and dust together.

## Future Scope
- Hyperlocal CPCB/OpenAQ sensor fusion and push alerts when AQI crosses household thresholds.
- Voice-first WhatsApp/IVR bot in regional languages for elderly and low-literacy users.
- Community RWA dashboard to track collective clean-air pledges and open-burning reports.
