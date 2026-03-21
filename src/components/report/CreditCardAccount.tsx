/**
 * CreditCardAccount — Single credit card row with utilization bar.
 *
 * SRP: Renders one credit card's details and utilization indicator.
 *
 * Used by: src/components/CreditReportTab.tsx
 */
import { AlertTriangle } from "lucide-react";
import AnimatedCard from "@/components/shared/AnimatedCard";
import { formatCurrency } from "@/lib/formatters";

interface CreditCardAccountProps {
  card: {
    id: number;
    name: string;
    bill: number;
    due: string;
    used: number;
    limit: number;
    billLabel?: string;
    dueLabel?: string;
  };
  /** Stagger animation index */
  index: number;
}

/** Returns utilization status styling based on percentage */
const getUtilizationStyle = (used: number, limit: number) => {
  const pct = (used / limit) * 100;
  return pct > 30
    ? { text: "text-destructive", isHigh: true, label: "High Usage" }
    : { text: "text-accent", isHigh: false, label: "Healthy" };
};

const CreditCardAccount = ({ card, index }: CreditCardAccountProps) => {
  const pct = Math.round((card.used / card.limit) * 100);
  const util = getUtilizationStyle(card.used, card.limit);

  return (
    <AnimatedCard index={index} className="gradient-card rounded-xl p-4 border border-border">
      {/* Header: card name + utilization badge */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-foreground">{card.name}</span>
        <div className="flex items-center gap-1">
          {util.isHigh && <AlertTriangle className="w-3 h-3 text-destructive" />}
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${util.isHigh ? "bg-destructive/15 text-destructive" : "bg-accent/15 text-accent"}`}>
            {util.label}
          </span>
        </div>
      </div>

      {/* Utilization progress bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-muted-foreground">{formatCurrency(card.used)} used</span>
          <span className="text-muted-foreground">{formatCurrency(card.limit)} limit</span>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${util.isHigh ? "bg-destructive" : "bg-accent"}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="text-right mt-1">
          <span className={`text-xs font-bold ${util.text}`}>{pct}%</span>
        </div>
      </div>

      {/* Bill & due date */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div>
          <span className="text-muted-foreground">{card.billLabel ?? "Bill"}: </span>
          <span className="text-foreground font-medium">{formatCurrency(card.bill)}</span>
        </div>
        <div>
          <span className="text-muted-foreground">{card.dueLabel ?? "Due"}: </span>
          <span className="text-foreground">{card.due}</span>
        </div>
      </div>
    </AnimatedCard>
  );
};

export default CreditCardAccount;
