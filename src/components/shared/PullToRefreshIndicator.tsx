/**
 * PullToRefreshIndicator — Visual indicator for pull-to-refresh gesture.
 *
 * SRP: Renders the animated spinner/arrow based on pull state. No gesture logic.
 *
 * Props:
 *   - pullDistance: current pull distance from usePullToRefresh
 *   - isRefreshing: whether refresh is in progress
 *   - canRefresh: whether threshold is met (triggers visual feedback)
 *
 * Used by:
 *   - src/components/HomeTab.tsx → Rendered above dashboard content
 *
 * Dependencies:
 *   - lucide-react → RefreshCw icon
 */
import { RefreshCw } from "lucide-react";

interface PullToRefreshIndicatorProps {
  pullDistance: number;
  isRefreshing: boolean;
  canRefresh: boolean;
}

const PullToRefreshIndicator = ({ pullDistance, isRefreshing, canRefresh }: PullToRefreshIndicatorProps) => {
  if (pullDistance === 0 && !isRefreshing) return null;

  /** Rotation based on pull progress (0–360°) */
  const rotation = Math.min((pullDistance / 80) * 360, 360);
  /** Opacity ramps up as user pulls */
  const opacity = Math.min(pullDistance / 40, 1);

  return (
    <div
      className="flex items-center justify-center overflow-hidden transition-all duration-200"
      style={{ height: `${pullDistance}px`, opacity }}
    >
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
          canRefresh || isRefreshing
            ? "bg-primary/15 scale-110"
            : "bg-muted scale-100"
        }`}
      >
        <RefreshCw
          className={`w-4 h-4 transition-colors ${
            canRefresh || isRefreshing ? "text-primary" : "text-muted-foreground"
          } ${isRefreshing ? "animate-spin" : ""}`}
          style={!isRefreshing ? { transform: `rotate(${rotation}deg)` } : undefined}
        />
      </div>
    </div>
  );
};

export default PullToRefreshIndicator;
