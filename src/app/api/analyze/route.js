import { NextResponse } from "next/server";

const MODELS = ["gemini-3.5-flash-lite", "gemini-2.5-flash"];
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function callGeminiWithRetry(prompt, apiKey) {
  let lastErrorText = "";
  let lastStatus = 503;

  for (const model of MODELS) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.3,
              responseMimeType: "application/json",
            },
          }),
        }
      );

      if (response.ok) {
        return { ok: true, data: await response.json() };
      }

      lastStatus = response.status;
      lastErrorText = await response.text();

      // Retry only on temporary high demand / rate limit (503 or 429)
      if ((response.status === 503 || response.status === 429) && attempt < 2) {
        await sleep(800 * attempt);
        continue;
      }
      break;
    }
  }

  return { ok: false, status: lastStatus, errorText: lastErrorText };
}

export async function POST(request) {
  try {
    const { contractText, contractTitle } = await request.json();

    if (!contractText || !contractText.trim()) {
      return NextResponse.json(
        { error: "Please provide contract or client brief text to analyze." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is missing in .env.local" },
        { status: 500 }
      );
    }

    const prompt = `You are ContractLens AI, an expert legal-risk & scope-protection analyst for freelancers.
Analyze the following contract or client brief and return ONLY valid JSON (no markdown code fences, no extra text) matching this exact structure:

{
  "title": "Short descriptive title",
  "client": "Client or company name if mentioned, else 'Prospective Client'",
  "contractType": "Fixed-Price Contract | Client Brief | Retainer Agreement",
  "riskScore": 0 to 100 integer (higher = riskier for freelancer),
  "riskLevel": "Low Risk" | "Medium Risk" | "High Risk",
  "summary": "1-2 sentence executive summary of key risks for a freelancer",
  "extractedTerms": {
    "payment": "Concise payment summary",
    "revisions": "Concise revision terms",
    "ipRights": "Concise IP ownership summary",
    "timeline": "Concise timeline/deadline summary"
  },
  "badges": [
    { "label": "Short tag (max 3 words)", "severity": "High Risk" | "Medium Risk" | "Safe Clause" }
  ],
  "workflowSteps": [
    { "step": 1, "title": "Scope Audited", "status": "completed", "note": "Actionable note" },
    { "step": 2, "title": "Red Flags Flagged", "status": "completed", "note": "Actionable note" },
    { "step": 3, "title": "Counter-Clauses Ready", "status": "active", "note": "Actionable note" },
    { "step": 4, "title": "Milestone Split", "status": "pending", "note": "Actionable note" },
    { "step": 5, "title": "Safe to Sign", "status": "pending", "note": "Actionable note" }
  ],
  "clauses": [
    {
      "id": "unique-id",
      "category": "Clause category",
      "severity": "High Risk" | "Medium Risk" | "Safe Clause",
      "originalText": "Relevant quote or summary from input",
      "riskReason": "Why this creates scope creep, unpaid work, or liability for the freelancer",
      "counterClause": "Polite, clear, freelancer-protective replacement clause ready to copy"
    }
  ],
  "categoryScores": [
    { "name": "Scope Creep Exposure", "score": 0-100, "color": "bg-rose-500" },
    { "name": "Payment Safety Risk", "score": 0-100, "color": "bg-amber-500" },
    { "name": "IP Ownership Protection", "score": 0-100, "color": "bg-amber-500" },
    { "name": "Termination Fairness", "score": 0-100, "color": "bg-emerald-500" }
  ]
}

Contract / Brief Title Hint: ${contractTitle || "Untitled Contract"}
Text to Analyze:
"""
${contractText}
"""`;

    const result = await callGeminiWithRetry(prompt, apiKey);

    if (!result.ok) {
      return NextResponse.json(
        { error: `Gemini API error: ${result.errorText}` },
        { status: result.status }
      );
    }

    const rawContent = result.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawContent) {
      return NextResponse.json(
        { error: "Empty response received from Gemini." },
        { status: 502 }
      );
    }

    const cleanedJson = rawContent
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    const parsed = JSON.parse(cleanedJson);

    return NextResponse.json({
      analysis: {
        ...parsed,
        id: `custom-${Date.now()}`,
        rawText: contractText,
      },
    });
  } catch (error) {
    console.error("Contract analysis error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to analyze contract." },
      { status: 500 }
    );
  }
}