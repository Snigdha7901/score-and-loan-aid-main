/**
 * ScoreCircle — Animated SVG credit score visualization.
 *
 * SRP: Renders the score ring with gradient colors based on score range.
 *
 * Props:
 *   - score: numeric credit score (300–900)
 *   - category: score category label (overridden by tier logic)
 *   - lastUpdated: formatted date string for last refresh
 *   - daysUntilRefresh: days remaining until next refresh allowed
 *
 * Used by:
 *   - src/components/HomeTab.tsx → Dashboard score card
 *   - src/pages/CreditReportSummary.tsx → Report overview
 *
 * Dependencies:
 *   - lucide-react → RefreshCw icon
 */
import { RefreshCw } from "lucide-react";

interface ScoreCircleProps {
  score: number;
  category: string;
  /** Formatted last-updated date (e.g. "2 Mar 2026") */
  lastUpdated?: string;
  /** Days until next refresh is allowed (0 = can refresh now) */
  daysUntilRefresh?: number;
}

/** Score thresholds and their gradient/color mappings */
const SCORE_TIERS = [
  { min: 750, gradient: "url(#scoreGradientGreen)", textColor: "text-accent", label: "Excellent" },
  { min: 650, gradient: "url(#scoreGradientGold)", textColor: "text-primary", label: "Good" },
  { min: 550, gradient: "url(#scoreGradientWarning)", textColor: "text-warning", label: "Fair" },
  { min: 0, gradient: "url(#scoreGradientRed)", textColor: "text-destructive", label: "Poor" },
] as const;

const ScoreCircle = ({ score, category, lastUpdated, daysUntilRefresh }: ScoreCircleProps) => {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const percentage = score / 900;
  const offset = circumference - percentage * circumference;

  /* Find the tier that matches the score */
  const tier = SCORE_TIERS.find((t) => score >= t.min) ?? SCORE_TIERS[SCORE_TIERS.length - 1];

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-52 h-52 score-ring">
        <svg className="w-52 h-52 -rotate-90" viewBox="0 0 160 160">
          <defs>
            <linearGradient id="scoreGradientGreen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(162, 50%, 42%)" />
              <stop offset="100%" stopColor="hsl(148, 55%, 50%)" />
            </linearGradient>
            <linearGradient id="scoreGradientGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(32, 80%, 48%)" />
              <stop offset="100%" stopColor="hsl(38, 85%, 60%)" />
            </linearGradient>
            <linearGradient id="scoreGradientWarning" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(38, 92%, 50%)" />
              <stop offset="100%" stopColor="hsl(28, 80%, 52%)" />
            </linearGradient>
            <linearGradient id="scoreGradientRed" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(4, 72%, 56%)" />
              <stop offset="100%" stopColor="hsl(0, 65%, 48%)" />
            </linearGradient>
          </defs>

          {/* Background track */}
          <circle cx="80" cy="80" r={radius} stroke="hsl(228, 18%, 89%)" strokeWidth="8" fill="none" opacity="0.5" />
          {/* Tick marks overlay */}
          <circle cx="80" cy="80" r={radius} stroke="hsl(228, 18%, 89%)" strokeWidth="8" fill="none" strokeDasharray="2 8" opacity="0.3" />
          {/* Animated score arc */}
          <circle
            cx="80" cy="80" r={radius}
            stroke={tier.gradient}
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-widest mb-1">Credit Score</span>
          <span className="text-5xl font-bold text-foreground tracking-tight">{score}</span>
          <span className={`text-sm font-semibold mt-1 ${tier.textColor}`}>{tier.label}</span>
          <span className="text-[10px] text-muted-foreground mt-0.5">out of 900</span>
        </div>
      </div>

      {/* Refresh status indicator */}
      {lastUpdated && (
        <div className="flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-card border border-border premium-shadow animate-fade-in">
          <RefreshCw className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            {daysUntilRefresh !== undefined && daysUntilRefresh > 0 ? (
              <>Next refresh in <span className="font-medium text-foreground">{daysUntilRefresh}d</span> · Last <span className="font-medium text-foreground">{lastUpdated}</span></>
            ) : (
              <>Refresh available · Last <span className="font-medium text-foreground">{lastUpdated}</span></>
            )}
          </span>
        </div>
      )}
    </div>
  );
};

export default ScoreCircle;
