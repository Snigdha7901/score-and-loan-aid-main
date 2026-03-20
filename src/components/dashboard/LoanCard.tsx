/**
 * LoanCard — Dashboard personal loan CTA card.
 *
 * SRP: Renders loan offer teaser with navigation to loan flow.
 *
 * Used by: src/components/HomeTab.tsx
 */
import { useNavigate } from "react-router-dom";
import { ArrowRight, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedCard from "@/components/shared/AnimatedCard";
import { ROUTES } from "@/lib/routes";

interface LoanCardProps {
  animationIndex?: number;
}

const LoanCard = ({ animationIndex = 3 }: LoanCardProps) => {
  const navigate = useNavigate();

  return (
    <AnimatedCard index={animationIndex} className="bg-card rounded-2xl p-5 border border-primary/20 premium-shadow">
      <div className="flex items-center gap-2 mb-2">
        <IndianRupee className="w-5 h-5 text-primary" />
        <span className="font-semibold text-foreground">Need money instantly?</span>
      </div>
      <p className="text-muted-foreground text-sm mb-4">Low interest personal loans up to ₹5 lakh</p>
      <Button
        onClick={() => navigate(ROUTES.LOAN_FLOW)}
        variant="outline"
        className="w-full h-11 rounded-xl border-primary/30 text-primary font-semibold gap-2 active:scale-[0.98] transition-all"
      >
        Check Loan Offers <ArrowRight className="w-4 h-4" />
      </Button>
    </AnimatedCard>
  );
};

export default LoanCard;
