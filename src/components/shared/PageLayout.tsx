/**
 * PageLayout — Shared page shell providing consistent structure.
 *
 * Responsibilities (SRP):
 *   - Renders the app-container wrapper with back navigation
 *   - Applies entrance animation (animate-fade-in) to page content
 *
 * Open/Closed: Extendable via children slot, no modification needed for new pages.
 *
 * Used by:
 *   - src/pages/PhoneEntry.tsx
 *   - src/pages/OTPVerification.tsx
 *   - src/pages/IntentSelection.tsx
 *   - src/pages/IdentityVerification.tsx
 *   - src/pages/Paywall.tsx
 *   - src/pages/LoanFlow.tsx
 *
 * Dependencies:
 *   - react-router-dom → useNavigate for default back behavior
 *   - lucide-react     → ArrowLeft icon
 *   - src/index.css    → .app-container, .animate-fade-in utility classes
 */
import { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface PageLayoutProps {
  children: ReactNode;
  /** Custom back handler. Defaults to navigate(-1). Pass `null` to hide the back button. */
  onBack?: (() => void) | null;
  /** Additional classes for the content wrapper */
  className?: string;
}

const PageLayout = ({ children, onBack, className = "" }: PageLayoutProps) => {
  const navigate = useNavigate();

  const handleBack = onBack === null ? null : (onBack ?? (() => navigate(-1)));

  return (
    <div className={`app-container flex flex-col min-h-screen px-6 py-6 animate-fade-in ${className}`}>
      {handleBack && (
        <button
          onClick={handleBack}
          className="text-muted-foreground mb-8 w-fit hover:text-foreground transition-colors active:scale-95"
          aria-label="Go back"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
      )}
      {children}
    </div>
  );
};

export default PageLayout;
