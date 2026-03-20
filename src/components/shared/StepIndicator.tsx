/**
 * StepIndicator — Visual progress indicator for multi-step flows.
 *
 * SRP: Only renders step state visuals (circles + connector lines). No navigation logic.
 * Open/Closed: Works with any number of steps via `totalSteps` prop.
 *
 * Visual states:
 *   - Completed steps: accent background with checkmark icon
 *   - Current step: gold gradient with number, slightly larger scale + shadow
 *   - Future steps: muted background with number
 *
 * Used by:
 *   - src/pages/IdentityVerification.tsx → 3-step PAN → Name → DOB flow
 *
 * Dependencies:
 *   - lucide-react     → CheckCircle2 icon for completed steps
 *   - src/index.css    → .gradient-gold utility class
 */
import { CheckCircle2 } from "lucide-react";

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const StepIndicator = ({ currentStep, totalSteps }: StepIndicatorProps) => (
  <div className="flex items-center gap-2 mb-8 animate-fade-in">
    {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
      <div key={step} className="flex items-center gap-2">
        {/* Step circle */}
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 ${
            step < currentStep
              ? "bg-accent text-accent-foreground scale-90"
              : step === currentStep
              ? "gradient-gold text-primary-foreground scale-100 shadow-md"
              : "bg-muted text-muted-foreground scale-90"
          }`}
        >
          {step < currentStep ? <CheckCircle2 className="w-4 h-4" /> : step}
        </div>
        {/* Connector line between steps */}
        {step < totalSteps && (
          <div
            className={`w-8 h-0.5 rounded-full transition-colors duration-300 ${
              step < currentStep ? "bg-accent" : "bg-muted"
            }`}
          />
        )}
      </div>
    ))}
  </div>
);

export default StepIndicator;
