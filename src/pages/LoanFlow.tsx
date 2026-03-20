/**
 * LoanFlow — Multi-step loan application: eligibility → amount → offers → approved.
 *
 * SRP: Orchestrates the loan flow steps.
 * DIP: Uses ROUTES from routes for navigation.
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check, IndianRupee } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { mockLoanOffers } from "@/data/mockData";
import { ROUTES } from "@/lib/routes";
import { formatCurrency } from "@/lib/formatters";
import PageLayout from "@/components/shared/PageLayout";
import PageHeader from "@/components/shared/PageHeader";
import PrimaryButton from "@/components/shared/PrimaryButton";
import AnimatedCard from "@/components/shared/AnimatedCard";

type Step = "eligibility" | "amount" | "offers" | "approved";

/** Calculate EMI using reducing balance formula */
const calculateEMI = (principal: number, annualRate: number, months: number): number => {
  const monthlyRate = annualRate / 1200;
  const factor = Math.pow(1 + monthlyRate, months);
  return Math.round((principal * monthlyRate * factor) / (factor - 1));
};

const LoanFlow = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("eligibility");
  const [amount, setAmount] = useState([200000]);
  const [tenure, setTenure] = useState([36]);

  /** Back handler changes by step */
  const handleBack = () => {
    const backMap: Record<Step, () => void> = {
      eligibility: () => navigate(-1),
      amount: () => setStep("eligibility"),
      offers: () => setStep("amount"),
      approved: () => setStep("offers"),
    };
    backMap[step]();
  };

  /* --- Step: Eligibility --- */
  if (step === "eligibility") {
    return (
      <PageLayout onBack={handleBack}>
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-6 animate-scale-in">
          <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center animate-check-bounce">
            <Check className="w-10 h-10 text-accent" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">You're eligible!</h1>
            <p className="text-muted-foreground text-sm">Pre-approved loan up to ₹5,00,000</p>
          </div>
          <PrimaryButton onClick={() => setStep("amount")} className="max-w-[300px]">
            Choose Amount
          </PrimaryButton>
        </div>
      </PageLayout>
    );
  }

  /* --- Step: Amount Selection --- */
  if (step === "amount") {
    const emi = calculateEMI(amount[0], 10.5, tenure[0]);

    return (
      <PageLayout onBack={handleBack}>
        <div className="flex-1 flex flex-col gap-8 animate-fade-in">
          <PageHeader title="Select loan details" />

          <AnimatedCard className="bg-card rounded-2xl p-6 border border-border space-y-8">
            {/* Amount slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Loan Amount</span>
                <span className="text-xl font-bold text-primary">{formatCurrency(amount[0])}</span>
              </div>
              <Slider
                value={amount} onValueChange={setAmount}
                min={50000} max={500000} step={10000}
                className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>₹50,000</span><span>₹5,00,000</span>
              </div>
            </div>

            {/* Tenure slider */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Tenure</span>
                <span className="text-xl font-bold text-primary">{tenure[0]} months</span>
              </div>
              <Slider value={tenure} onValueChange={setTenure} min={12} max={60} step={6} />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>12 months</span><span>60 months</span>
              </div>
            </div>

            {/* EMI preview */}
            <div className="bg-secondary rounded-xl p-4 text-center">
              <div className="text-xs text-muted-foreground mb-1">Estimated EMI</div>
              <div className="text-2xl font-bold text-foreground">{formatCurrency(emi)}</div>
              <div className="text-xs text-muted-foreground mt-1">per month @ 10.5% p.a.</div>
            </div>
          </AnimatedCard>

          <PrimaryButton onClick={() => setStep("offers")} className="gap-2">
            View Offers <ArrowRight className="w-5 h-5" />
          </PrimaryButton>
        </div>
      </PageLayout>
    );
  }

  /* --- Step: Loan Offers --- */
  if (step === "offers") {
    return (
      <PageLayout onBack={handleBack}>
        <div className="flex-1 flex flex-col gap-6 animate-fade-in">
          <PageHeader title="Loan Offers" subtitle="Choose the best offer for you" />

          <div className="space-y-4">
            {mockLoanOffers.map((offer, i) => (
              <AnimatedCard key={offer.id} index={i}>
                <button
                  onClick={() => setStep("approved")}
                  className="w-full p-5 rounded-2xl bg-card border border-border text-left
                    hover:border-primary/50 hover:shadow-md transition-all duration-200 active:scale-[0.98]"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-foreground">{offer.lender}</span>
                    <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-full">Best Rate</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <div className="text-lg font-bold text-primary">{offer.rate}%</div>
                      <div className="text-xs text-muted-foreground">Interest</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-foreground">{formatCurrency(offer.maxAmount / 100000)}L</div>
                      <div className="text-xs text-muted-foreground">Max Amount</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-foreground">{offer.tenure.split("–")[1]}</div>
                      <div className="text-xs text-muted-foreground">Max Tenure</div>
                    </div>
                  </div>
                </button>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </PageLayout>
    );
  }

  /* --- Step: Approved --- */
  return (
    <PageLayout onBack={null}>
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-6 animate-scale-in">
        <div className="w-24 h-24 rounded-full gradient-gold flex items-center justify-center animate-pulse-glow">
          <IndianRupee className="w-12 h-12 text-primary-foreground" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-foreground">Loan Approved! 🎉</h1>
          <p className="text-muted-foreground text-sm">
            Your loan of {formatCurrency(amount[0])} has been approved.
            <br />Amount will be disbursed within 24 hours.
          </p>
        </div>
        <PrimaryButton onClick={() => navigate(ROUTES.APP)} className="max-w-[300px] gap-2">
          Go to Dashboard <ArrowRight className="w-5 h-5" />
        </PrimaryButton>
      </div>
    </PageLayout>
  );
};

export default LoanFlow;
