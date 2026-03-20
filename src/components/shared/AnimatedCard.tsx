/**
 * AnimatedCard — A wrapper that applies staggered fade-in entrance animation.
 *
 * SRP: Only adds entrance animation timing. No layout or styling opinions.
 *
 * The `index` prop creates a stagger effect: each card delays by index × 80ms,
 * creating a cascading entrance when multiple cards appear simultaneously.
 *
 * Used by:
 *   - src/components/HomeTab.tsx         → Dashboard cards (score, bills, loans, etc.)
 *   - src/components/CreditReportTab.tsx → Stats, account cards, enquiries
 *   - src/components/PayBillsTab.tsx     → Bill and EMI cards
 *   - src/pages/CreditReportSummary.tsx  → Stats grid and improvement plan items
 *   - src/pages/IntentSelection.tsx      → Intent option cards
 *   - src/pages/LoanFlow.tsx             → Loan offer cards
 *   - src/pages/Paywall.tsx              → Features list card
 *
 * Dependencies:
 *   - src/lib/utils.ts    → cn() for class merging
 *   - tailwind.config.ts  → animate-fade-in keyframe
 */
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  /** Stagger index for delayed entrance (0-based) */
  index?: number;
}

const AnimatedCard = ({ children, className, index = 0 }: AnimatedCardProps) => (
  <div
    className={cn("animate-fade-in", className)}
    style={{ animationDelay: `${index * 80}ms`, animationFillMode: "backwards" }}
  >
    {children}
  </div>
);

export default AnimatedCard;
