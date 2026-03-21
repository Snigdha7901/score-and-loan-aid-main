/**
 * HomeTab — Dashboard home screen composing modular card components.
 *
 * SRP: Orchestrates dashboard layout and pull-to-refresh. Each card is a
 * separate component in src/components/dashboard/.
 *
 * Features:
 *   - Pull-to-refresh gesture to simulate credit score refresh
 *   - Refresh cooldown: actual score refresh only every 10 days
 *   - Toast feedback for refresh results
 *
 * Dependencies:
 *   - src/context/AppContext.tsx                 → Global state
 *   - src/hooks/usePullToRefresh.ts              → Touch gesture logic
 *   - src/components/shared/PullToRefreshIndicator.tsx
 *   - src/components/dashboard/ScoreCard.tsx      → Score visualization
 *   - src/components/dashboard/BillsCard.tsx      → Bill payment preview
 *   - src/components/dashboard/LoanCard.tsx       → Loan offer CTA
 *   - src/components/dashboard/ProductCards.tsx    → FD card + Debt consolidation
 *   - src/components/ScoreHistoryChart.tsx         → Score trend chart
 */
import { useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useToast } from "@/hooks/use-toast";
import { mockLoans, mockCreditCards } from "@/data/mockData";
import { ROUTES } from "@/lib/routes";
import PullToRefreshIndicator from "@/components/shared/PullToRefreshIndicator";
import usePullToRefresh from "@/hooks/usePullToRefresh";
import AnimatedCard from "@/components/shared/AnimatedCard";
import ScoreHistoryChart from "@/components/ScoreHistoryChart";
import ScoreCard from "@/components/dashboard/ScoreCard";
import BillsCard from "@/components/dashboard/BillsCard";
import LoanCard from "@/components/dashboard/LoanCard";
import ProductCards from "@/components/dashboard/ProductCards";

const HomeTab = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isSubscribed, creditScore, creditReport, refreshCreditScore, loadCreditReport, daysUntilRefresh, lastReportPull } = useApp();

  useEffect(() => {
    if (!isSubscribed) return;
    void loadCreditReport();
  }, [isSubscribed, loadCreditReport]);

  /** Pull-to-refresh handler — shows toast with result */
  const handleRefresh = useCallback(async () => {
    const didRefresh = await refreshCreditScore();
    if (didRefresh) {
      toast({
        title: "Score Updated ✅",
        description: "Your credit score has been refreshed from Experian.",
      });
    } else {
      toast({
        title: "Score already up to date",
        description: `Next refresh available in ${daysUntilRefresh} day${daysUntilRefresh !== 1 ? "s" : ""}. Reports refresh every 10 days.`,
      });
    }
  }, [refreshCreditScore, daysUntilRefresh, toast]);

  const { pullDistance, isRefreshing, canRefresh, handlers } = usePullToRefresh({
    onRefresh: handleRefresh,
  });

  /** Format last pull date for display */
  const lastPullFormatted = lastReportPull.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  /** Filter overdue loans for bills card */
  const overdueLoans = mockLoans.filter((l) => l.status === "overdue");

  return (
    <div
      className="space-y-4 pb-24 px-5 pt-6 animate-fade-in overflow-y-auto"
      style={{ maxHeight: "100vh" }}
      {...handlers}
    >
      {/* Pull-to-refresh visual indicator */}
      <PullToRefreshIndicator
        pullDistance={pullDistance}
        isRefreshing={isRefreshing}
        canRefresh={canRefresh}
      />

      {/* Header with profile button */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-foreground">Welcome back 👋</h1>
        <button
          onClick={() => navigate(ROUTES.PROFILE)}
          className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors active:scale-95"
          aria-label="Profile"
        >
          <User className="w-4 h-4 text-primary" />
        </button>
      </div>

      {/* Credit Score */}
      <ScoreCard
        isSubscribed={isSubscribed}
        creditScore={creditScore}
        category={creditReport.category}
        lastPullFormatted={lastPullFormatted}
        daysUntilRefresh={daysUntilRefresh}
      />

      {/* Score History Chart (subscribers only) */}
      {isSubscribed && (
        <AnimatedCard index={1} className="bg-card rounded-2xl p-5 border border-border premium-shadow">
          <ScoreHistoryChart />
        </AnimatedCard>
      )}

      {/* Pay Bills */}
      <BillsCard
        isSubscribed={isSubscribed}
        overdueLoans={overdueLoans}
        creditCards={mockCreditCards}
      />

      {/* Personal Loan */}
      <LoanCard />

      {/* FD Card + Debt Consolidation */}
      <ProductCards />
    </div>
  );
};

export default HomeTab;
