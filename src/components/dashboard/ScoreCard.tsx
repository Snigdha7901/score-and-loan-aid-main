/**
 * ScoreCard — Dashboard credit score card (subscribed vs locked state).
 *
 * SRP: Renders score visualization or unlock CTA. No data fetching.
 *
 * Used by: src/components/HomeTab.tsx
 */
import { Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ScoreCircle from "@/components/ScoreCircle";
import PrimaryButton from "@/components/shared/PrimaryButton";
import AnimatedCard from "@/components/shared/AnimatedCard";
import { ROUTES } from "@/lib/routes";

interface ScoreCardProps {
  isSubscribed: boolean;
  creditScore: number;
  category: string;
  lastPullFormatted: string;
  daysUntilRefresh: number;
}

const ScoreCard = ({ isSubscribed, creditScore, category, lastPullFormatted, daysUntilRefresh }: ScoreCardProps) => {
  const navigate = useNavigate();

  return (
    <AnimatedCard index={0} className="bg-card rounded-2xl p-5 border border-border premium-shadow">
      {isSubscribed ? (
        <>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-muted-foreground">Your Credit Score</span>
            <span className="text-[10px] text-muted-foreground bg-secondary px-2 py-1 rounded-full">Experian</span>
          </div>
          <div className="flex justify-center">
            <ScoreCircle score={creditScore} category={category} lastUpdated={lastPullFormatted} daysUntilRefresh={daysUntilRefresh} />
          </div>
          <p className="text-center text-[10px] text-muted-foreground mt-3 animate-fade-in">
            ↓ Pull down to refresh score
          </p>
        </>
      ) : (
        <>
          <div className="flex items-center gap-3 mb-3">
            <Lock className="w-5 h-5 text-primary" />
            <span className="font-semibold text-foreground">Unlock your credit score</span>
          </div>
          <p className="text-muted-foreground text-sm mb-4">See your score, track improvements, and get AI guidance.</p>
          <PrimaryButton onClick={() => navigate(ROUTES.IDENTITY)} className="h-12">
            View My Score
          </PrimaryButton>
        </>
      )}
    </AnimatedCard>
  );
};

export default ScoreCard;
