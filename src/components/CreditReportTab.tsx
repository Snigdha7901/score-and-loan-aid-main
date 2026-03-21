/**
 * CreditReportTab — Full credit report view composing modular sub-components.
 *
 * SRP: Orchestrates report layout. Each account type is a separate component
 * in src/components/report/.
 *
 * Dependencies:
 *   - src/components/report/CreditCardAccount.tsx → Card utilization rows
 *   - src/components/report/LoanAccount.tsx       → Active loan rows
 *   - src/components/report/EnquiryRow.tsx        → Hard enquiry rows
 *   - src/components/shared/LockedFeature.tsx     → Paywall state
 */
import { useEffect, useState } from "react";
import { Download, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useApp } from "@/context/AppContext";
import { formatCurrency } from "@/lib/formatters";
import ScoreCircle from "@/components/ScoreCircle";
import LockedFeature from "@/components/shared/LockedFeature";
import AnimatedCard from "@/components/shared/AnimatedCard";
import CreditCardAccount from "@/components/report/CreditCardAccount";
import LoanAccount from "@/components/report/LoanAccount";
import EnquiryRow from "@/components/report/EnquiryRow";

const CreditReportTab = () => {
  const { isSubscribed, creditReport, lastReportPull, daysUntilRefresh, loadCreditReport } = useApp();
  const report = creditReport;
  const [showClosedLoans, setShowClosedLoans] = useState(false);

  useEffect(() => {
    if (!isSubscribed) return;
    void loadCreditReport();
  }, [isSubscribed, loadCreditReport]);

  const lastPullFormatted = lastReportPull.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  /* Locked state for non-subscribers */
  if (!isSubscribed) {
    return (
      <LockedFeature
        title="Credit Report Locked"
        description="Subscribe to view your full credit report with detailed insights."
        ctaText="Unlock Report"
      />
    );
  }

  /** Quick stats derived from report data */
  const quickStats = [
    { label: "Payment History", value: `${report.paymentHistory}%`, color: report.paymentHistory >= 90 ? "text-accent" : "text-warning" },
    { label: "Utilization", value: `${report.utilization}%`, color: report.utilization <= 30 ? "text-accent" : "text-destructive" },
    { label: "Overdue", value: report.overduePayments, color: report.overduePayments > 0 ? "text-destructive" : "text-accent" },
  ];

  return (
    <div className="space-y-6 pb-24 px-5 pt-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-foreground">Credit Report</h1>
        <span className="text-xs text-muted-foreground">Experian</span>
      </div>

      {/* Score circle */}
      <div className="flex justify-center gradient-score-bg rounded-2xl p-6 border border-border premium-shadow animate-scale-in">
        <ScoreCircle score={report.score} category={report.category} lastUpdated={lastPullFormatted} daysUntilRefresh={daysUntilRefresh} />
      </div>

      {/* Quick stats grid */}
      <div className="grid grid-cols-3 gap-3">
        {quickStats.map((stat, i) => (
          <AnimatedCard key={stat.label} index={i} className="gradient-card rounded-xl p-3 border border-border text-center">
            <div className="text-[10px] text-muted-foreground mb-1">{stat.label}</div>
            <div className={`text-lg font-bold ${stat.color}`}>{stat.value}</div>
          </AnimatedCard>
        ))}
      </div>

      {/* Download report CTA */}
      <Button
        variant="outline"
        className="w-full h-12 rounded-xl border-primary/30 text-primary font-semibold gap-2 active:scale-[0.98] transition-all"
        onClick={() => alert("Your detailed credit report PDF will be downloaded shortly.")}
      >
        <Download className="w-4 h-4" />
        Download Detailed Report (PDF)
      </Button>

      {/* Active Accounts — Tabbed */}
      <section>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Active Accounts
        </h2>
        <Tabs defaultValue="credit-cards" className="w-full">
          <TabsList className="w-full bg-secondary rounded-xl h-11">
            <TabsTrigger value="credit-cards" className="flex-1 rounded-lg text-xs font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Credit Cards ({report.creditCardsList.length})
            </TabsTrigger>
            <TabsTrigger value="loan-emi" className="flex-1 rounded-lg text-xs font-semibold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Loan EMIs ({report.activeLoansList.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="credit-cards" className="mt-3 space-y-3">
            {report.creditCardsList.map((card, i) => (
              <CreditCardAccount key={card.id} card={card} index={i} />
            ))}
          </TabsContent>

          <TabsContent value="loan-emi" className="mt-3 space-y-3">
            {report.activeLoansList.map((loan, i) => (
              <LoanAccount key={loan.id} loan={loan} index={i} />
            ))}
          </TabsContent>
        </Tabs>
      </section>

      {/* Closed Loans — Collapsible */}
      <section>
        <button onClick={() => setShowClosedLoans(!showClosedLoans)} className="flex items-center justify-between w-full mb-3">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Closed Loans ({report.closedLoansList.length})
          </h2>
          {showClosedLoans
            ? <ChevronUp className="w-4 h-4 text-muted-foreground" />
            : <ChevronDown className="w-4 h-4 text-muted-foreground" />
          }
        </button>
        {showClosedLoans && (
          <div className="space-y-3 animate-fade-in">
            {report.closedLoansList.map((loan, i) => (
              <AnimatedCard key={loan.id} index={i} className="gradient-card rounded-xl p-4 border border-border opacity-70">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-foreground">{loan.name}</span>
                  <span className="text-[10px] bg-accent/15 text-accent px-2 py-0.5 rounded-full font-medium">Closed</span>
                </div>
                <div className="flex gap-4 text-xs text-muted-foreground">
                  <span>{formatCurrency(loan.totalAmount)}</span>
                  <span>Closed: {loan.closedDate}</span>
                </div>
              </AnimatedCard>
            ))}
          </div>
        )}
      </section>

      {/* Credit Enquiries */}
      <section>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Credit Enquiries ({report.enquiries.length})
        </h2>
        <div className="space-y-3">
          {report.enquiries.map((enq, i) => (
            <EnquiryRow key={enq.id} enquiry={enq} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default CreditReportTab;
