/**
 * PageHeader — Consistent page title and subtitle.
 *
 * SRP: Only renders heading text. No logic, no side effects.
 *
 * Used by:
 *   - src/pages/PhoneEntry.tsx
 *   - src/pages/OTPVerification.tsx
 *   - src/pages/IntentSelection.tsx
 *   - src/pages/IdentityVerification.tsx (each step)
 *   - src/pages/LoanFlow.tsx (amount & offers steps)
 *   - src/pages/Paywall.tsx (indirectly via inline header)
 *
 * Dependencies: None (pure presentational component)
 */
interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

const PageHeader = ({ title, subtitle }: PageHeaderProps) => (
  <div className="space-y-2 animate-fade-in">
    <h1 className="text-2xl font-bold text-foreground">{title}</h1>
    {subtitle && <p className="text-muted-foreground text-sm">{subtitle}</p>}
  </div>
);

export default PageHeader;
