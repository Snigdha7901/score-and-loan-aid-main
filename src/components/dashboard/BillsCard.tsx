/**
 * BillsCard — Dashboard pay bills summary card.
 *
 * SRP: Renders overdue EMIs and credit card bills preview.
 *
 * Used by: src/components/HomeTab.tsx
 */
import { CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedCard from "@/components/shared/AnimatedCard";
import { formatCurrency } from "@/lib/formatters";

interface Loan {
  id: number;
  name: string;
  emi: number;
  due: string;
  status: "overdue" | "upcoming";
}

interface CreditCardData {
  id: number;
  name: string;
  bill: number;
  due: string;
}

interface BillsCardProps {
  isSubscribed: boolean;
  overdueLoans: Loan[];
  creditCards: CreditCardData[];
  /** Stagger animation index */
  animationIndex?: number;
}

const BillsCard = ({ isSubscribed, overdueLoans, creditCards, animationIndex = 2 }: BillsCardProps) => (
  <AnimatedCard index={animationIndex} className="bg-card rounded-2xl p-5 border border-border premium-shadow">
    <div className="flex items-center gap-2 mb-4">
      <CreditCard className="w-5 h-5 text-primary" />
      <span className="font-semibold text-foreground">Pay Bills</span>
    </div>

    {isSubscribed ? (
      <div className="space-y-3">
        {/* Overdue EMIs */}
        {overdueLoans.map((l) => (
          <div key={l.id} className="flex items-center justify-between p-3 rounded-xl bg-destructive/5 border border-destructive/20">
            <div>
              <div className="text-sm font-medium text-foreground">{l.name}</div>
              <div className="text-xs text-destructive">Overdue · Due {l.due}</div>
            </div>
            <Button size="sm" className="rounded-lg bg-destructive text-destructive-foreground text-xs h-8">
              {formatCurrency(l.emi)}
            </Button>
          </div>
        ))}
        {/* First credit card */}
        {creditCards.slice(0, 1).map((c) => (
          <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-secondary">
            <div>
              <div className="text-sm font-medium text-foreground">{c.name}</div>
              <div className="text-xs text-muted-foreground">Due {c.due}</div>
            </div>
            <Button size="sm" variant="outline" className="rounded-lg text-xs h-8">
              {formatCurrency(c.bill)}
            </Button>
          </div>
        ))}
      </div>
    ) : (
      <div>
        <p className="text-muted-foreground text-sm mb-3">Paying credit card bills on time improves your score.</p>
        {creditCards.slice(0, 1).map((c) => (
          <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-secondary">
            <div>
              <div className="text-sm font-medium text-foreground">{c.name}</div>
              <div className="text-xs text-muted-foreground">Due {c.due}</div>
            </div>
            <Button size="sm" variant="outline" className="rounded-lg text-xs h-8">Pay Now</Button>
          </div>
        ))}
      </div>
    )}
  </AnimatedCard>
);

export default BillsCard;
