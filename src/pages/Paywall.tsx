/**
 * Paywall — Premium subscription offer screen.
 *
 * SRP: Displays features list, pricing, and subscription CTA.
 * OCP: Add features to FEATURES array without modifying render logic.
 */
import { useNavigate } from "react-router-dom";
import { Check, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ROUTES } from "@/lib/routes";
import PageLayout from "@/components/shared/PageLayout";
import PrimaryButton from "@/components/shared/PrimaryButton";
import AnimatedCard from "@/components/shared/AnimatedCard";

/** Premium features list — extend this array for new features */
const FEATURES = [
  "Full credit report from Experian",
  "EMI & bill tracking dashboard",
  "AI credit expert guidance",
  "Step-by-step score improvement plan",
  "Monthly score monitoring",
] as const;

const Paywall = () => {
  const navigate = useNavigate();
  const { setIsSubscribed } = useApp();

  const handleUnlock = () => {
    setIsSubscribed(true);
    navigate(ROUTES.SUBSCRIPTION_SUCCESS);
  };

  return (
    <PageLayout>
      <div className="flex-1 flex flex-col gap-8">
        {/* Header */}
        <div className="text-center space-y-3 animate-scale-in">
          <div className="w-16 h-16 rounded-2xl gradient-gold flex items-center justify-center mx-auto glow-gold">
            <Sparkles className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Unlock Your Credit Improvement Plan</h1>
          <p className="text-muted-foreground text-sm">Everything you need to reach 800+ score</p>
        </div>

        {/* Features list */}
        <AnimatedCard className="gradient-card rounded-2xl p-6 border border-border space-y-4">
          {FEATURES.map((feature, i) => (
            <div
              key={feature}
              className="flex items-start gap-3 animate-fade-in"
              style={{ animationDelay: `${i * 60}ms`, animationFillMode: "backwards" }}
            >
              <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5 text-accent" />
              </div>
              <span className="text-foreground text-sm">{feature}</span>
            </div>
          ))}
        </AnimatedCard>

        {/* Pricing */}
        <div className="space-y-3 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground">
              ₹84<span className="text-base font-normal text-muted-foreground"> + GST</span>
            </div>
            <div className="text-lg font-semibold text-primary mt-0.5">= ₹99/month</div>
            <p className="text-muted-foreground text-xs mt-1">Cancel anytime. No hidden charges.</p>
          </div>

          <PrimaryButton onClick={handleUnlock}>
            Unlock My Credit Plan
          </PrimaryButton>

          <button
            onClick={() => navigate(ROUTES.APP)}
            className="w-full text-center text-muted-foreground text-sm py-2 hover:text-foreground transition-colors"
          >
            Skip for now
          </button>
        </div>
      </div>
    </PageLayout>
  );
};

export default Paywall;
