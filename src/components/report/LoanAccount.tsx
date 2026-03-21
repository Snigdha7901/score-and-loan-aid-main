/**
 * LoanAccount — Single active loan row with EMI details.
 *
 * SRP: Renders one loan's details with overdue status indicator.
 *
 * Used by: src/components/CreditReportTab.tsx
 */
import AnimatedCard from "@/components/shared/AnimatedCard";
import { formatCurrency } from "@/lib/formatters";

interface LoanAccountProps {
  loan: {
    id: number;
    name: string;
    emi: number;
    due: string;
    status: "overdue" | "upcoming";
    remaining: number;
    tenure: string;
    paymentLabel?: string;
    dueLabel?: string;
    balanceLabel?: string;
  };
  index: number;
}

const LoanAccount = ({ loan, index }: LoanAccountProps) => (
  <AnimatedCard
    index={index}
    className={`gradient-card rounded-xl p-4 border ${loan.status === "overdue" ? "border-destructive/30" : "border-border"}`}
  >
    <div className="flex items-center justify-between mb-2">
      <span className="text-sm font-medium text-foreground">{loan.name}</span>
      {loan.status === "overdue" && (
        <span className="text-[10px] bg-destructive/15 text-destructive px-2 py-0.5 rounded-full font-medium">
          Overdue
        </span>
      )}
    </div>
    <div className="grid grid-cols-2 gap-2 text-xs">
      <div>
        <span className="text-muted-foreground">{loan.paymentLabel ?? "EMI"}: </span>
        <span className="text-foreground font-medium">{formatCurrency(loan.emi)}</span>
      </div>
      <div>
        <span className="text-muted-foreground">{loan.dueLabel ?? "Due"}: </span>
        <span className={loan.status === "overdue" ? "text-destructive font-medium" : "text-foreground"}>
          {loan.due}
        </span>
      </div>
      <div>
        <span className="text-muted-foreground">{loan.balanceLabel ?? "Remaining"}: </span>
        <span className="text-foreground">{formatCurrency(loan.remaining)}</span>
      </div>
      <div>
        <span className="text-muted-foreground">Tenure: </span>
        <span className="text-foreground">{loan.tenure}</span>
      </div>
    </div>
  </AnimatedCard>
);

export default LoanAccount;
