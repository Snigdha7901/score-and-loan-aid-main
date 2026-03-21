/**
 * CreditReportSummary — Post-subscription credit report overview.
 *
 * SRP: Renders report summary with stats and improvement plan.
 * DIP: Uses ROUTES from routes, formatCurrency not needed here (plain numbers).
 */
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { mockImprovementPlan } from "@/data/mockData";
import { useApp } from "@/context/AppContext";
import { ROUTES } from "@/lib/routes";
import ScoreCircle from "@/components/ScoreCircle";
import PrimaryButton from "@/components/shared/PrimaryButton";
import AnimatedCard from "@/components/shared/AnimatedCard";

/** Impact level badge colors */
const IMPACT_STYLES = {
  high: "bg-destructive/10 text-destructive",
  medium: "bg-primary/10 text-primary",
  low: "bg-muted text-muted-foreground",
} as const;

const CreditReportSummary = () => {
  const navigate = useNavigate();
  const { creditReport, lastReportPull, daysUntilRefresh, loadCreditReport } = useApp();
  const report = creditReport;

  useEffect(() => {
    void loadCreditReport();
  }, [loadCreditReport]);

  const lastPullFormatted = lastReportPull.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const stats = [
    { label: "Active Loans", value: report.activeLoans, color: "text-foreground" },
    { label: "Credit Cards", value: report.creditCards, color: "text-foreground" },
    { label: "Overdue", value: report.overduePayments, color: report.overduePayments > 0 ? "text-destructive" : "text-accent" },
  ];

  return (
    <div className="app-container flex flex-col min-h-screen px-6 py-6 pb-8 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-foreground">Your Credit Report</h1>
        <span className="text-xs text-muted-foreground">Experian</span>
      </div>

      {/* Score visualization */}
      <div className="flex justify-center mb-8 animate-scale-in">
        <ScoreCircle
          score={report.score}
          category={report.category}
          lastUpdated={lastPullFormatted}
          daysUntilRefresh={daysUntilRefresh}
        />
      </div>

      {/* Quick stats grid */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {stats.map((stat, i) => (
          <AnimatedCard key={stat.label} index={i} className="bg-card rounded-xl p-4 border border-border text-center">
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
          </AnimatedCard>
        ))}
      </div>

      {/* Improvement plan */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Your Score Improvement Plan</h2>
        <div className="space-y-3">
          {mockImprovementPlan.map((item, i) => (
            <AnimatedCard
              key={item.id}
              index={i}
              className={`flex items-start gap-3 p-4 rounded-xl border transition-all ${
                item.done ? "bg-accent/5 border-accent/20" : "bg-card border-border"
              }`}
            >
              <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                item.done ? "bg-accent/20" : "bg-muted"
              }`}>
                <span className={item.done ? "text-accent text-xs" : "text-muted-foreground text-xs"}>
                  {item.done ? "✓" : "○"}
                </span>
              </div>
              <div className="flex-1">
                <p className={`text-sm ${item.done ? "text-muted-foreground line-through" : "text-foreground"}`}>
                  {item.action}
                </p>
                <span className={`text-xs mt-1 inline-block px-2 py-0.5 rounded-full ${IMPACT_STYLES[item.impact]}`}>
                  {item.impact} impact
                </span>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>

      <PrimaryButton onClick={() => navigate(ROUTES.APP)} className="mt-8 gap-2">
        Go to Dashboard
        <ArrowRight className="w-5 h-5" />
      </PrimaryButton>
    </div>
  );
};

export default CreditReportSummary;
