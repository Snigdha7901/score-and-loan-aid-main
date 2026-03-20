/**
 * ConsentCheckbox — A labeled consent row with checkbox and descriptive text.
 *
 * SRP: Renders a single consent option. No form-level logic or validation.
 * Liskov: Behaves like a standard controlled checkbox with children as label content.
 *
 * Used by:
 *   - src/pages/OTPVerification.tsx → 3 consent checkboxes:
 *       1. Bureau report + data privacy (links to /privacy-policy)
 *       2. Partner data sharing (links to /terms)
 *       3. Communications consent (optional)
 *
 * Dependencies:
 *   - src/components/ui/checkbox.tsx → Radix UI Checkbox primitive
 */
import { ReactNode } from "react";
import { Checkbox } from "@/components/ui/checkbox";

interface ConsentCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
}

const ConsentCheckbox = ({ checked, onChange, children }: ConsentCheckboxProps) => (
  <label className="flex items-start gap-3 cursor-pointer group">
    <Checkbox
      checked={checked}
      onCheckedChange={(v) => onChange(!!v)}
      className="mt-0.5 border-muted-foreground transition-all duration-200
        data-[state=checked]:bg-primary data-[state=checked]:border-primary
        group-hover:border-primary/50"
    />
    <span className="text-xs text-muted-foreground leading-relaxed">
      {children}
    </span>
  </label>
);

export default ConsentCheckbox;
