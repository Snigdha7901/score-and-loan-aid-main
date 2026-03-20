/**
 * SubscriptionSuccess — Confirmation screen after subscribing.
 * Auto-redirects to dashboard after 2.5 seconds.
 *
 * SRP: Only shows success state and handles redirect timer.
 */
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Sparkles } from "lucide-react";
import { ROUTES } from "@/lib/routes";

const SubscriptionSuccess = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate(ROUTES.APP), 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="app-container flex flex-col items-center justify-center min-h-screen px-6 animate-fade-in">
      <div className="flex flex-col items-center gap-6 text-center">
        {/* Success icon with bounce animation */}
        <div className="w-24 h-24 rounded-full bg-accent/15 flex items-center justify-center glow-success animate-check-bounce">
          <CheckCircle2 className="w-14 h-14 text-accent" />
        </div>

        <div className="space-y-2 animate-slide-up" style={{ animationDelay: "300ms" }}>
          <h1 className="text-2xl font-bold text-foreground">You're All Set! 🎉</h1>
          <p className="text-muted-foreground text-sm max-w-[260px]">
            Your credit improvement plan is now active. Let's boost your score!
          </p>
        </div>

        <div className="flex items-center gap-2 text-primary text-sm font-medium animate-fade-in" style={{ animationDelay: "600ms" }}>
          <Sparkles className="w-4 h-4" />
          <span>Taking you to your dashboard...</span>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionSuccess;
