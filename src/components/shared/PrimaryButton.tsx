/**
 * PrimaryButton — The gold gradient CTA button used across the app.
 *
 * SRP: Wraps shadcn Button with the app's primary CTA styling (gradient-gold).
 * Liskov: Drop-in replacement for any Button usage; extends ButtonProps.
 *
 * Used by:
 *   - Nearly every page for the main CTA (Continue, Verify, Unlock, etc.)
 *   - src/components/shared/LockedFeature.tsx
 *   - src/components/PayBillsTab.tsx (Upgrade Now)
 *
 * Dependencies:
 *   - src/components/ui/button.tsx → Base Button component and ButtonProps type
 *   - src/lib/utils.ts            → cn() for class merging
 *   - src/index.css               → .gradient-gold utility class
 */
import { Button, ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PrimaryButtonProps extends ButtonProps {
  /** Full-width by default */
  fullWidth?: boolean;
}

const PrimaryButton = ({ className, fullWidth = true, children, ...props }: PrimaryButtonProps) => (
  <Button
    className={cn(
      "h-14 text-base font-semibold rounded-xl gradient-gold text-primary-foreground",
      "hover:opacity-90 transition-all disabled:opacity-40",
      "active:scale-[0.98] transform",
      fullWidth && "w-full",
      className
    )}
    {...props}
  >
    {children}
  </Button>
);

export default PrimaryButton;
