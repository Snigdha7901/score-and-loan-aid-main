/**
 * usePullToRefresh — Touch-based pull-to-refresh hook for mobile dashboards.
 *
 * SRP: Manages touch gesture detection and refresh state. No UI rendering.
 *
 * Returns:
 *   - pullDistance: current pull distance in px (for visual indicator)
 *   - isRefreshing: whether the refresh callback is running
 *   - canRefresh: whether the pull threshold has been met
 *   - handlers: onTouchStart/Move/End to attach to a scrollable container
 *
 * Used by:
 *   - src/components/HomeTab.tsx → Dashboard pull-to-refresh
 *
 * Dependencies: None (pure React hook)
 */
import { useState, useRef, useCallback } from "react";

/** Minimum pull distance (px) to trigger a refresh */
const PULL_THRESHOLD = 80;
/** Maximum visual pull distance (px) — prevents over-stretching */
const MAX_PULL = 120;

interface UsePullToRefreshOptions {
  /** Async callback invoked when refresh is triggered */
  onRefresh: () => Promise<void>;
}

const usePullToRefresh = ({ onRefresh }: UsePullToRefreshOptions) => {
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const startY = useRef(0);
  const pulling = useRef(false);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    /* Only allow pull when scrolled to top */
    const el = e.currentTarget;
    if (el.scrollTop > 0 || isRefreshing) return;
    startY.current = e.touches[0].clientY;
    pulling.current = true;
  }, [isRefreshing]);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (!pulling.current) return;
    const delta = Math.max(0, e.touches[0].clientY - startY.current);
    /* Apply diminishing returns past threshold for rubber-band feel */
    const dampened = Math.min(delta * 0.5, MAX_PULL);
    setPullDistance(dampened);
  }, []);

  const onTouchEnd = useCallback(async () => {
    if (!pulling.current) return;
    pulling.current = false;

    if (pullDistance >= PULL_THRESHOLD) {
      setIsRefreshing(true);
      setPullDistance(PULL_THRESHOLD); // Hold at threshold during refresh
      await onRefresh();
      setIsRefreshing(false);
    }
    setPullDistance(0);
  }, [pullDistance, onRefresh]);

  return {
    pullDistance,
    isRefreshing,
    canRefresh: pullDistance >= PULL_THRESHOLD,
    handlers: { onTouchStart, onTouchMove, onTouchEnd },
  };
};

export default usePullToRefresh;
