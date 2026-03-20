/**
 * Landing — First screen users see. SEO-optimized with semantic HTML.
 *
 * SRP: Renders the landing hero and trust indicators.
 * OCP: Add trust indicators to TRUST_INDICATORS array without modifying render logic.
 *
 * Route: "/" (registered in src/App.tsx)
 */
import { useNavigate } from "react-router-dom";
import { Shield, Building, Users, ArrowRight, Sparkles } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import PrimaryButton from "@/components/shared/PrimaryButton";

/** Trust indicator data — extend this array for new indicators */
const TRUST_INDICATORS = [
  { icon: Shield, label: "Secure", color: "text-accent" },
  { icon: Building, label: "RBI Compliant", color: "text-primary" },
  { icon: Users, label: "1,00,000+ users", color: "text-primary" },
] as const;

const Landing = () => {
  const navigate = useNavigate();

  return (
    <main className="app-container flex flex-col items-center justify-between min-h-screen px-6 py-12 animate-fade-in">
      {/* Hero section */}
      <header className="flex-1 flex flex-col items-center justify-center text-center gap-8">
        <div
          className="w-16 h-16 rounded-2xl gradient-gold flex items-center justify-center mb-2 glow-gold animate-scale-in"
          role="img"
          aria-label="CreditSathi logo"
        >
          <Sparkles className="w-7 h-7 text-primary-foreground" />
        </div>

        <div className="space-y-4 animate-slide-up">
          <h1 className="text-3xl font-bold tracking-tight text-foreground leading-tight">
            Better Credit.<br />
            <span className="text-primary">Cheaper Loans.</span>
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed max-w-[300px]">
            Track your credit score, pay EMIs on time, and unlock lower interest loans.
          </p>
        </div>

        <PrimaryButton
          onClick={() => navigate(ROUTES.PHONE)}
          className="max-w-[300px] gap-2 glow-gold animate-glow-pulse"
        >
          Get Started
          <ArrowRight className="w-5 h-5" />
        </PrimaryButton>
      </header>

      {/* Trust indicators */}
      <footer className="w-full max-w-[340px] pb-4 animate-fade-in" style={{ animationDelay: "300ms" }}>
        <nav aria-label="Trust indicators" className="flex items-center justify-center gap-6 text-muted-foreground text-xs">
          {TRUST_INDICATORS.map(({ icon: Icon, label, color }) => (
            <div key={label} className="flex items-center gap-1.5">
              <Icon className={`w-4 h-4 ${color}`} aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
        </nav>
      </footer>
    </main>
  );
};

export default Landing;
