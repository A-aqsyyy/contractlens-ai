"use client";

import { useState, useEffect } from "react";
import {
  ShieldAlert,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Plus,
  Sparkles,
  Scale,
  Clock,
  DollarSign,
  Lock,
  Layers,
  X,
  Loader2,
  ClipboardCopy,
} from "lucide-react";
import { SAMPLE_CONTRACTS } from "./data/sampleContracts";
import RiskGauge from "./components/RiskGauge";

const STORAGE_KEY = "contractlens_recent_scans";

export default function ContractLensDashboard() {
  const [recentScans, setRecentScans] = useState([]);
  const [selectedContract, setSelectedContract] = useState(SAMPLE_CONTRACTS[0]);
  const [activeStep, setActiveStep] = useState(3);
  const [copiedId, setCopiedId] = useState(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [contractTitle, setContractTitle] = useState("");
  const [customText, setCustomText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;

      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        queueMicrotask(() => {
          setRecentScans(parsed);
        });
      }
    } catch (err) {
      console.error("Failed to load recent scans from localStorage:", err);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recentScans));
    } catch (err) {
      console.error("Failed to save recent scans to localStorage:", err);
    }
  }, [recentScans]);

  const handleCopy = async (id, text) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyAllClauses = async () => {
    const clauses = selectedContract.clauses || [];
    if (clauses.length === 0) return;

    const formatted = clauses
      .map(
        (c, idx) =>
          `${idx + 1}. ${c.category} (${c.severity})\nCounter-Offer: ${c.counterClause}`
      )
      .join("\n\n");

    const fullMessage = `Proposed Counter-Clauses for "${selectedContract.title}":\n\n${formatted}`;
    await navigator.clipboard.writeText(fullMessage);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2500);
  };

  const handleAnalyzeContract = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!customText.trim()) {
      setErrorMsg("Please paste a contract or client brief first.");
      return;
    }

    setIsAnalyzing(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contractTitle: contractTitle.trim(),
          contractText: customText.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to analyze contract.");
      }

      const analyzed = data.analysis;
      setRecentScans((prev) => [analyzed, ...prev]);
      setSelectedContract(analyzed);
      setActiveStep(3);
      setIsDrawerOpen(false);
      setContractTitle("");
    } catch (err) {
      setErrorMsg(err.message || "Something went wrong while analyzing.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSeverityBadge = (severity) => {
    if (severity === "High Risk")
      return "bg-rose-50 text-rose-700 border-rose-200";
    if (severity === "Medium Risk")
      return "bg-amber-50 text-amber-700 border-amber-200";
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  };

  const getScoreBarColor = (score, fallbackColor) => {
    const num = Number(score) || 0;
    if (num >= 70) return "bg-rose-500";
    if (num >= 40) return "bg-amber-500";
    return fallbackColor || "bg-emerald-500";
  };

  const currentStepObj =
    selectedContract.workflowSteps?.find((s) => s.step === activeStep) ||
    selectedContract.workflowSteps?.[0] || {
      title: "Scope Audited",
      note: "Review risk flags and recommended counter-clauses below.",
    };

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-slate-900 font-sans">
      {/* Left Dark Navy Sidebar */}
      <aside className="w-64 bg-[#0F172A] text-slate-300 flex flex-col justify-between shrink-0 border-r border-slate-800">
        <div className="overflow-y-auto">
          {/* Brand */}
          <div className="h-16 px-6 flex items-center gap-2.5 border-b border-slate-800/80">
            <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white font-bold shadow-sm">
              <Scale className="w-4 h-4" />
            </div>
            <div>
              <span className="text-white font-semibold tracking-tight text-base block leading-none">
                ContractLens
              </span>
              <span className="text-[11px] text-indigo-400 font-medium">
                Freelance Risk AI
              </span>
            </div>
          </div>

          {/* Primary Action */}
          <div className="p-4">
            <button
              onClick={() => {
                setErrorMsg("");
                setIsDrawerOpen(true);
              }}
              className="w-full py-2.5 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium flex items-center justify-center gap-2 transition shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Analyze New Contract
            </button>
          </div>

          {/* Recent Live Scans */}
          {recentScans.length > 0 && (
            <div className="px-3 mb-4">
              <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-indigo-400 mb-2">
                Live AI Scans
              </p>
              <nav className="space-y-1">
                {recentScans.map((item) => {
                  const isActive = item.id === selectedContract.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setSelectedContract(item);
                        setActiveStep(3);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-sm flex items-start gap-2.5 transition cursor-pointer ${
                        isActive
                          ? "bg-slate-800/90 text-white font-medium"
                          : "text-slate-400 hover:bg-slate-800/40 hover:text-slate-200"
                      }`}
                    >
                      <Sparkles
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          isActive ? "text-indigo-400" : "text-slate-500"
                        }`}
                      />
                      <div className="truncate">
                        <div className="truncate">{item.title}</div>
                        <div className="text-xs text-slate-500 truncate">
                          Score: {item.riskScore}/100 • {item.client}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </nav>
            </div>
          )}

          {/* Sample Presets Navigation */}
          <div className="px-3 mt-2">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Sample Audits
            </p>
            <nav className="space-y-1">
              {SAMPLE_CONTRACTS.map((item) => {
                const isActive = item.id === selectedContract.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedContract(item);
                      setActiveStep(3);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm flex items-start gap-2.5 transition cursor-pointer ${
                      isActive
                        ? "bg-slate-800/90 text-white font-medium"
                        : "text-slate-400 hover:bg-slate-800/40 hover:text-slate-200"
                    }`}
                  >
                    <FileText
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        isActive ? "text-indigo-400" : "text-slate-500"
                      }`}
                    />
                    <div className="truncate">
                      <div className="truncate">{item.title}</div>
                      <div className="text-xs text-slate-500 truncate">
                        {item.client}
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Footer Info */}
        <div className="p-4 pb-12 border-t border-slate-800/80 text-xs text-slate-400">
          <div className="flex items-center gap-1.5 text-slate-300 font-medium mb-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span>Gemini AI Active</span>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Live clause extraction &amp; counter-offer engine connected.
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold text-slate-900">
              Contract Risk Analysis
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
              {selectedContract.contractType}
            </span>
          </div>

          <button
            onClick={() => {
              setErrorMsg("");
              setIsDrawerOpen(true);
            }}
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            Paste Contract / Brief
          </button>
        </header>

        {/* Dashboard Body */}
        <main className="p-8 max-w-6xl w-full mx-auto space-y-6">
          {/* Row 1: Top Executive Summary + Risk Gauge */}
          <section className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Details */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Client: {selectedContract.client}
                </p>
                <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
                  {selectedContract.title}
                </h2>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {selectedContract.summary}
                </p>
              </div>

              {/* Risk Flag Pills */}
              <div className="flex flex-wrap gap-2">
                {selectedContract.badges?.map((badge, idx) => (
                  <span
                    key={idx}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium border ${getSeverityBadge(
                      badge.severity
                    )}`}
                  >
                    {badge.severity === "Safe Clause" ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5" />
                    )}
                    {badge.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Gauge + Key Terms */}
            <div className="lg:col-span-5 lg:border-l lg:border-slate-100 lg:pl-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-between gap-4">
              <RiskGauge
                score={selectedContract.riskScore}
                riskLevel={selectedContract.riskLevel}
              />

              <div className="w-full sm:w-auto flex-1 space-y-2 text-xs">
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                    Payment
                  </span>
                  <span className="font-semibold text-slate-800 text-right">
                    {selectedContract.extractedTerms?.payment}
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-slate-400" />
                    Revisions
                  </span>
                  <span className="font-semibold text-slate-800 text-right">
                    {selectedContract.extractedTerms?.revisions}
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    IP Rights
                  </span>
                  <span className="font-semibold text-slate-800 text-right">
                    {selectedContract.extractedTerms?.ipRights}
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    Timeline
                  </span>
                  <span className="font-semibold text-slate-800 text-right">
                    {selectedContract.extractedTerms?.timeline}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Row 2: Protection & Negotiation Workflow Stepper */}
          <section className="bg-white rounded-xl border border-slate-200 shadow-xs p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-semibold text-slate-900">
                Freelancer Protection Workflow
              </h3>
              <span className="text-xs text-slate-500">
                Click any stage for action guidance
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {selectedContract.workflowSteps?.map((s) => {
                const isSelected = s.step === activeStep;
                const isDone = s.status === "completed";
                return (
                  <button
                    key={s.step}
                    onClick={() => setActiveStep(s.step)}
                    className={`p-3 rounded-lg border text-left transition cursor-pointer ${
                      isSelected
                        ? "border-indigo-500 bg-indigo-50/50 ring-1 ring-indigo-500"
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                          isDone
                            ? "bg-emerald-500 text-white"
                            : isSelected
                            ? "bg-indigo-600 text-white"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {isDone ? "✓" : s.step}
                      </span>
                      <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                        Step {s.step}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-slate-800">
                      {s.title}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 p-3.5 rounded-lg bg-slate-50 border border-slate-200/80 text-xs text-slate-700 flex items-center gap-2.5">
              <ShieldAlert className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>
                <strong className="text-slate-900">
                  {currentStepObj.title}:
                </strong>{" "}
                {currentStepObj.note}
              </span>
            </div>
          </section>

          {/* Row 3: Clause Breakdown + Risk Category Bars */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Flagged Clauses & Counter-Clauses */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Clause Breakdown &amp; Safe Counter-Offers
                  </h3>
                  <span className="text-xs text-slate-500">
                    {selectedContract.clauses?.length || 0} clauses flagged
                  </span>
                </div>

                {selectedContract.clauses?.length > 0 && (
                  <button
                    onClick={handleCopyAllClauses}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-medium transition cursor-pointer shrink-0"
                  >
                    {copiedAll ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        All Copied
                      </>
                    ) : (
                      <>
                        <ClipboardCopy className="w-3.5 h-3.5" />
                        Copy All Counter-Offers
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {selectedContract.clauses?.map((clause) => (
                  <div
                    key={clause.id}
                    className="p-4 rounded-lg border border-slate-200 bg-slate-50/40 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-800">
                        {clause.category}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${getSeverityBadge(
                          clause.severity
                        )}`}
                      >
                        {clause.severity}
                      </span>
                    </div>

                    <blockquote className="text-xs italic text-slate-600 border-l-2 border-rose-400 pl-3 py-0.5">
                      &ldquo;{clause.originalText}&rdquo;
                    </blockquote>

                    <p className="text-xs text-slate-700 leading-relaxed">
                      <strong className="text-slate-900">Why it&apos;s risky:</strong>{" "}
                      {clause.riskReason}
                    </p>

                    <div className="p-3 rounded-md bg-emerald-50/70 border border-emerald-200/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-emerald-800 uppercase tracking-wider">
                          Recommended Safe Counter-Clause
                        </span>
                        <button
                          onClick={() =>
                            handleCopy(clause.id, clause.counterClause)
                          }
                          className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-900 cursor-pointer"
                        >
                          {copiedId === clause.id ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copy Clause
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-xs text-emerald-950 leading-relaxed">
                        {clause.counterClause}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Risk Breakdown Bars */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-xs p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Risk Exposure Breakdown
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Category-level protection score across key contract areas
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  {selectedContract.categoryScores?.map((cat, index) => (
                    <div key={index} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-700">
                          {cat.name}
                        </span>
                        <span className="font-semibold text-slate-900">
                          {cat.score}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${getScoreBarColor(
                            cat.score,
                            cat.color
                          )} transition-all duration-500`}
                          style={{ width: `${cat.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-900 text-slate-200 space-y-2">
                <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  Live Gemini AI Contract Scan
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Click &ldquo;Analyze New Contract&rdquo; to paste any real Fiverr brief, Upwork message, or agreement and generate safe counter-clauses.
                </p>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Slide-Over Input Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-[1px]">
          <form
            onSubmit={handleAnalyzeContract}
            className="w-full max-w-lg bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col justify-between p-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Analyze Contract or Client Brief
                  </h3>
                  <p className="text-xs text-slate-500">
                    Powered by Gemini AI • Extract traps &amp; draft counter-offers
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Contract / Project Title (Optional)
                </label>
                <input
                  type="text"
                  value={contractTitle}
                  onChange={(e) => setContractTitle(e.target.value)}
                  placeholder="e.g., Next.js SaaS Dashboard Scope"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Paste Contract Text, Fiverr Brief, or Client Chat
                </label>
                <textarea
                  rows={11}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Paste client message, Fiverr requirement, or contract clauses here..."
                  className="w-full rounded-lg border border-slate-300 p-3.5 text-xs text-slate-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {errorMsg && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
                  {errorMsg}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                disabled={isAnalyzing}
                onClick={() => setIsDrawerOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isAnalyzing}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Analyzing with Gemini...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Run AI Risk Scan
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}