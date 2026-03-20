/**
 * ProductCards — FD Credit Card and Debt Consolidation cards.
 *
 * SRP: Renders product promotion cards with CTAs.
 *
 * Used by: src/components/HomeTab.tsx
 */
import { useState } from "react";
import { Shield, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedCard from "@/components/shared/AnimatedCard";

interface ProductCardsProps {
  /** Starting stagger index for animations */
  startIndex?: number;
}

const ProductCards = ({ startIndex = 4 }: ProductCardsProps) => {
  const [showDebtMessage, setShowDebtMessage] = useState(false);

  return (
    <>
      {/* FD Backed Credit Card */}
      <AnimatedCard index={startIndex} className="bg-card rounded-2xl p-5 border border-border premium-shadow">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-5 h-5 text-accent" />
          <span className="font-semibold text-foreground">FD Backed Credit Card</span>
        </div>
        <p className="text-muted-foreground text-sm mb-4">Build your credit safely with an FD backed credit card.</p>
        <Button variant="outline" className="w-full h-11 rounded-xl border-accent/30 text-accent font-semibold active:scale-[0.98] transition-all">
          Apply Now
        </Button>
      </AnimatedCard>

      {/* Debt Consolidation */}
      <AnimatedCard index={startIndex + 1} className="bg-card rounded-2xl p-5 border border-border premium-shadow">
        <div className="flex items-center gap-2 mb-2">
          <Landmark className="w-5 h-5 text-primary" />
          <span className="font-semibold text-foreground">Debt Consolidation</span>
        </div>
        <p className="text-muted-foreground text-sm mb-4">Combine all EMIs into one simple monthly payment.</p>
        <Button
          variant="outline"
          className="w-full h-11 rounded-xl font-semibold active:scale-[0.98] transition-all"
          onClick={() => setShowDebtMessage(true)}
        >
          Check Eligibility
        </Button>
        {showDebtMessage && (
          <div className="mt-3 p-3 rounded-xl bg-primary/5 border border-primary/20 animate-fade-in">
            <p className="text-sm text-foreground font-medium">Thanks for showing interest in Debt Consolidation! 🙏</p>
            <p className="text-xs text-muted-foreground mt-1">We'll reach out to you once we start this service. Stay tuned!</p>
          </div>
        )}
      </AnimatedCard>
    </>
  );
};

export default ProductCards;
