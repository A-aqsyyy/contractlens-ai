"use client";

export default function RiskGauge({ score = 74, riskLevel = "High Risk" }) {
  const clampedScore = Math.max(0, Math.min(100, Number(score) || 0));
  const radius = 78;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference - (clampedScore / 100) * circumference;

  const getColor = (val) => {
    if (val >= 70) return { stroke: "#EF4444", badge: "bg-rose-50 text-rose-700 border-rose-200" };
    if (val >= 40) return { stroke: "#F59E0B", badge: "bg-amber-50 text-amber-700 border-amber-200" };
    return { stroke: "#10B981", badge: "bg-emerald-50 text-emerald-700 border-emerald-200" };
  };

  const theme = getColor(clampedScore);

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-48 h-28 flex items-end justify-center">
        <svg viewBox="0 0 200 112" className="w-full h-full overflow-visible" aria-label={`Risk score ${clampedScore} out of 100`}>
          {/* Background Track */}
          <path
            d="M 22 100 A 78 78 0 0 1 178 100"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="16"
            strokeLinecap="round"
          />
          {/* Progress Arc */}
          <path
            d="M 22 100 A 78 78 0 0 1 178 100"
            fill="none"
            stroke={theme.stroke}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-700 ease-out"
          />
        </svg>

        <div className="absolute bottom-1 flex flex-col items-center">
          <span className="text-3xl font-bold tracking-tight text-slate-900">
            {clampedScore}
            <span className="text-sm font-medium text-slate-400">/100</span>
          </span>
          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
            Risk Score
          </span>
        </div>
      </div>

      <span className={`mt-2 px-2.5 py-0.5 text-xs font-semibold rounded-full border ${theme.badge}`}>
        {riskLevel}
      </span>
    </div>
  );
}