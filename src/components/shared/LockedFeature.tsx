/**
 * LockedFeature — Paywall placeholder shown to unsubscribed users.
 *
 * SRP: Shows a locked state with icon, message, and CTA button.
 * DIP: Depends on route string abstraction, not concrete navigation logic.
 */
import { useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import PrimaryButton from "@/components/shared/PrimaryButton";

interface LockedFeatureProps {
  title: string;
  description: string;
  ctaText: string;
  /** Route to navigate to on CTA click (defaults to identity verification) */
  ctaRoute?: string;
}

const LockedFeature = ({
  title,
  description,
  ctaText,
  ctaRoute = ROUTES.IDENTITY,
}: LockedFeatureProps) => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-8 pb-24 pt-6 min-h-[70vh] animate-fade-in">
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 animate-scale-in">
        <Lock className="w-8 h-8 text-primary" />
      </div>
      <h1 className="text-xl font-bold text-foreground mb-2">{title}</h1>
      <p className="text-muted-foreground text-sm mb-6 max-w-[280px]">{description}</p>
      <PrimaryButton
        onClick={() => navigate(ctaRoute)}
        fullWidth={false}
        className="px-8"
      >
        {ctaText}
      </PrimaryButton>
    </div>
  );
};

export default LockedFeature;
