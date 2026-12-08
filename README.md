# ContractLens AI — Freelance Contract Risk & Scope Analyzer

ContractLens AI is a full-stack web dashboard built for freelancers and independent developers to audit client briefs, proposals, and contracts before signing. Powered by Google Gemini AI, it detects hidden scope creep, payment delays, IP transfer traps, and unfair termination terms—and drafts ready-to-copy protective counter-clauses.

## Live Demo
-- **Live App:** [https://contractlens-ai-eight.vercel.app](https://contractlens-ai-eight.vercel.app/)

## Key Features
- **Live AI Contract & Brief Audit:** Paste any Fiverr brief, Upwork message, or legal agreement to generate an instant risk score (`0–100`) and executive summary.
- **Clause-by-Clause Risk Breakdown:** Flags high- and medium-risk clauses with clear explanations of financial or scope exposure.
- **One-Click Counter-Offers:** Copy individual protective replacement clauses or use **Copy All Counter-Offers** to send a structured negotiation reply.
- **Interactive Protection Workflow:** Step-by-step guidance from scope audit and red-flag detection to milestone splitting and sign-off.
- **Category Exposure Metrics:** Visual breakdown across *Scope Creep Exposure*, *Payment Safety Risk*, *IP Ownership Protection*, and *Termination Fairness*.
- **Automatic Model Retry & Fallback:** Built-in API resilience with retry handling and fallback across Gemini models.

## Tech Stack
- **Frontend:** Next.js (App Router), React, Tailwind CSS, Lucide React
- **Backend:** Next.js API Routes (`/api/analyze`)
- **AI Engine:** Google Gemini API (`gemini-3.5-flash-lite` with `gemini-2.5-flash` fallback)
- **Deployment:** Vercel

## Project Structure
```text
contractlens-ai/
├── src/
│   └── app/
│       ├── api/analyze/route.js      # Gemini AI analysis endpoint with retry/fallback
│       ├── components/RiskGauge.js   # SVG risk score gauge component
│       ├── data/sampleContracts.js   # Pre-loaded sample contract audits
│       ├── layout.js                 # Root layout & metadata
│       └── page.js                   # Main dashboard UI & slide-over scan drawer
├── .env.local                        # Local environment variables (gitignored)
└── package.json


```

## Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone git clone [https://github.com/A-aqsyyy/contractlens-ai.git](https://github.com/A-aqsyyy/contractlens-ai.git)
   cd contractlens-ai
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env.local` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_google_gemini_api_key
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.