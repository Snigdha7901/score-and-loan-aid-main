/**
 * FormField — Reusable labeled input with icon and inline error message.
 *
 * SRP: Renders a single form field (label, icon, input, error). No form-level concerns.
 * ISP: Accepts only what it needs via FormFieldProps — no form context dependency.
 *
 * Features:
 *   - Focus glow effect (gold ring via focus-visible shadow)
 *   - Error state with shake animation and destructive border
 *   - Fade-in entrance animation
 *
 * Used by:
 *   - src/pages/IdentityVerification.tsx → PAN, Name, DOB inputs (one per step)
 *
 * Dependencies:
 *   - src/components/ui/input.tsx → Base Input component
 *   - src/lib/utils.ts           → cn() for class merging
 *   - tailwind.config.ts         → animate-shake, animate-fade-in keyframes
 */
import { ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  /** Label text displayed above the input */
  label: string;
  /** Icon rendered beside the label */
  icon?: ReactNode;
  /** Error message shown below the input */
  error?: string;
  /** All standard input props forwarded to <Input> */
  inputProps: React.ComponentProps<typeof Input>;
  /** Additional class for the input element */
  inputClassName?: string;
}

const FormField = ({ label, icon, error, inputProps, inputClassName }: FormFieldProps) => (
  <div className="space-y-2 animate-fade-in">
    <label className="text-sm font-medium text-foreground flex items-center gap-2">
      {icon}
      {label}
    </label>
    <Input
      {...inputProps}
      className={cn(
        "h-14 rounded-xl bg-card border-border text-foreground",
        "transition-all duration-200",
        "focus-visible:ring-primary/30 focus-visible:border-primary/50 focus-visible:shadow-[0_0_0_3px_hsl(32,80%,48%,0.1)]",
        error && "border-destructive/50 animate-shake",
        inputClassName
      )}
    />
    {error && (
      <p className="text-xs text-destructive animate-fade-in">{error}</p>
    )}
  </div>
);

export default FormField;
