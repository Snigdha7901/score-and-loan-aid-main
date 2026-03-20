/**
 * PayBillsTab — Credit card bills and EMI payment overview.
 *
 * SRP: Renders bill/EMI lists. Upgrade prompt for non-subscribers.
 * DIP: Uses ROUTES for navigation, formatCurrency for display.
 */
import { useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApp } from "@/context/AppContext";
import { mockLoans, mockCreditCards } from "@/data/mockData";
import { ROUTES } from "@/lib/routes";
import { formatCurrency } from "@/lib/formatters";
import PrimaryButton from "@/components/shared/PrimaryButton";
import AnimatedCard from "@/components/shared/AnimatedCard";

const PayBillsTab = () => {
  const navigate = useNavigate();
  const { isSubscribed } = useApp();

  return (
    <div className="space-y-5 pb-24 px-5 pt-6 animate-fade-in">
      <h1 className="text-xl font-bold text-foreground">Pay Bills</h1>

      {/* Upgrade prompt for non-subscribers */}
      {!isSubscribed && (
        <AnimatedCard className="bg-primary/10 rounded-2xl p-5 border border-primary/20">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="font-semibold text-foreground">Track all your EMIs</span>
          </div>
          <p className="text-muted-foreground text-sm mb-3">Subscribe to see and pay all your loans and EMIs in one place.</p>
          <PrimaryButton onClick={() => navigate(ROUTES.PAYWALL)} className="h-11">
            Upgrade Now
          </PrimaryButton>
        </AnimatedCard>
      )}

      {/* Credit Card Bills — always visible */}
      <section>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Credit Card Bills</h2>
        <div className="space-y-3">
          {mockCreditCards.map((card, i) => (
            <AnimatedCard key={card.id} index={i} className="bg-card rounded-xl p-4 border border-border flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-foreground">{card.name}</div>
                <div className="text-xs text-muted-foreground">Due {card.due} · Min {formatCurrency(card.minDue)}</div>
              </div>
              <Button size="sm" className="rounded-lg gradient-gold text-primary-foreground text-xs h-9 px-4 active:scale-95 transition-transform">
                {formatCurrency(card.bill)}
              </Button>
            </AnimatedCard>
          ))}
        </div>
      </section>

      {/* Loan EMIs — subscribers only */}
      {isSubscribed && (
        <>
          {/* Overdue EMIs */}
          <section>
            <h2 className="text-sm font-semibold text-destructive uppercase tracking-wider mb-3">Overdue</h2>
            <div className="space-y-3">
              {mockLoans.filter((l) => l.status === "overdue").map((loan, i) => (
                <AnimatedCard key={loan.id} index={i} className="bg-card rounded-xl p-4 border border-destructive/20 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-foreground">{loan.name}</div>
                    <div className="text-xs text-destructive">Due {loan.due}</div>
                  </div>
                  <Button size="sm" className="rounded-lg bg-destructive text-destructive-foreground text-xs h-9 px-4 active:scale-95 transition-transform">
                    {formatCurrency(loan.emi)}
                  </Button>
                </AnimatedCard>
              ))}
            </div>
          </section>

          {/* Upcoming EMIs */}
          <section>
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Upcoming EMIs</h2>
            <div className="space-y-3">
              {mockLoans.filter((l) => l.status === "upcoming").map((loan, i) => (
                <AnimatedCard key={loan.id} index={i} className="bg-card rounded-xl p-4 border border-border flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-foreground">{loan.name}</div>
                    <div className="text-xs text-muted-foreground">Due {loan.due}</div>
                  </div>
                  <Button size="sm" variant="outline" className="rounded-lg text-xs h-9 px-4 active:scale-95 transition-transform">
                    {formatCurrency(loan.emi)}
                  </Button>
                </AnimatedCard>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default PayBillsTab;
