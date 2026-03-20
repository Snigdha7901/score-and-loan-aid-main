/**
 * IntentSelection — Lets users choose their primary goal.
 *
 * SRP: Renders intent options and navigates to the selected flow.
 * OCP: New intents are added to OPTIONS array without modifying render logic.
 */
import { useNavigate } from "react-router-dom";
import { TrendingUp, Wallet, LucideIcon } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import PageLayout from "@/components/shared/PageLayout";
import PageHeader from "@/components/shared/PageHeader";
import AnimatedCard from "@/components/shared/AnimatedCard";

/** Intent option configuration — extend this array for new options */
interface IntentOption {
  icon: LucideIcon;
  title: string;
  description: string;
  route: string;
  color: string;
  borderColor: string;
  bgColor: string;
}

const OPTIONS: IntentOption[] = [
  {
    icon: TrendingUp,
    title: "Improve my CIBIL score to 800+",
    description: "Get your credit report and a personalized plan to improve your score.",
    route: ROUTES.IDENTITY,
    color: "text-accent",
    borderColor: "border-accent/30",
    bgColor: "bg-accent/10",
  },
  {
    icon: Wallet,
    title: "Personal Loans",
    description: "Low interest personal loans with tenure up to 60 months.",
    route: ROUTES.LOAN_FLOW,
    color: "text-primary",
    borderColor: "border-primary/30",
    bgColor: "bg-primary/10",
  },
];

const IntentSelection = () => {
  const navigate = useNavigate();

  return (
    <PageLayout>
      <div className="flex-1 flex flex-col gap-8">
        <PageHeader
          title="What do you want help with today?"
          subtitle="Choose what matters most to you right now"
        />

        <div className="space-y-4">
          {OPTIONS.map((opt, i) => (
            <AnimatedCard key={opt.title} index={i}>
              <button
                onClick={() => navigate(opt.route)}
                className={`w-full p-5 rounded-2xl bg-card border ${opt.borderColor} text-left
                  transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]
                  hover:shadow-md`}
              >
                <div className={`w-12 h-12 rounded-xl ${opt.bgColor} flex items-center justify-center mb-4`}>
                  <opt.icon className={`w-6 h-6 ${opt.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">{opt.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{opt.description}</p>
              </button>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </PageLayout>
  );
};

export default IntentSelection;
