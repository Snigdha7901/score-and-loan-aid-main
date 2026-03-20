/**
 * App.tsx — Root application component.
 *
 * SRP: Wires providers and registers routes. No business logic.
 * OCP: Add new routes to ROUTE_CONFIG array without modifying component logic.
 *
 * Provider hierarchy (outermost → innermost):
 *   QueryClientProvider → TooltipProvider → AppProvider → BrowserRouter
 */
import { lazy, Suspense, ComponentType } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "@/context/AppContext";
import { ROUTES } from "@/lib/routes";

/* ─── Page imports ─── */
import Landing from "./pages/Landing";
import PhoneEntry from "./pages/PhoneEntry";
import OTPVerification from "./pages/OTPVerification";
import IntentSelection from "./pages/IntentSelection";
import IdentityVerification from "./pages/IdentityVerification";
import Paywall from "./pages/Paywall";
import SubscriptionSuccess from "./pages/SubscriptionSuccess";
import CreditReportSummary from "./pages/CreditReportSummary";
import LoanFlow from "./pages/LoanFlow";
import AppMain from "./pages/AppMain";
import Profile from "./pages/Profile";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import NotFound from "./pages/NotFound";

/** Route configuration — maps paths to page components */
const ROUTE_CONFIG: { path: string; element: ComponentType }[] = [
  /* Onboarding flow */
  { path: ROUTES.LANDING, element: Landing },
  { path: ROUTES.PHONE, element: PhoneEntry },
  { path: ROUTES.OTP, element: OTPVerification },
  { path: ROUTES.INTENT, element: IntentSelection },
  { path: ROUTES.IDENTITY, element: IdentityVerification },

  /* Subscription flow */
  { path: ROUTES.PAYWALL, element: Paywall },
  { path: ROUTES.SUBSCRIPTION_SUCCESS, element: SubscriptionSuccess },

  /* Post-subscription screens */
  { path: ROUTES.CREDIT_REPORT_SUMMARY, element: CreditReportSummary },
  { path: ROUTES.LOAN_FLOW, element: LoanFlow },
  { path: ROUTES.APP, element: AppMain },
  { path: ROUTES.PROFILE, element: Profile },

  /* Legal pages */
  { path: ROUTES.PRIVACY_POLICY, element: PrivacyPolicy },
  { path: ROUTES.TERMS, element: TermsAndConditions },
];

/** Single QueryClient instance for react-query caching */
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AppProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {ROUTE_CONFIG.map(({ path, element: Element }) => (
              <Route key={path} path={path} element={<Element />} />
            ))}
            {/* 404 fallback */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
