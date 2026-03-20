/**
 * routes.ts — Centralized route path constants.
 *
 * SRP: Single source of truth for all app routes.
 * OCP: Add new routes here without modifying existing code.
 *
 * Usage:
 *   import { ROUTES } from "@/lib/routes";
 *   navigate(ROUTES.PHONE);
 *
 * Consumed by:
 *   - src/App.tsx                          → Route registration
 *   - All pages and components that navigate
 */

/** All application route paths */
export const ROUTES = {
  /** Landing / hero page */
  LANDING: "/",
  /** Phone number entry */
  PHONE: "/phone",
  /** OTP verification */
  OTP: "/otp",
  /** Goal/intent selection */
  INTENT: "/intent",
  /** 3-step identity verification (PAN → Name → DOB) */
  IDENTITY: "/identity",
  /** Premium subscription paywall */
  PAYWALL: "/paywall",
  /** Post-subscription success screen */
  SUBSCRIPTION_SUCCESS: "/subscription-success",
  /** Credit report overview */
  CREDIT_REPORT_SUMMARY: "/credit-report-summary",
  /** Loan application flow */
  LOAN_FLOW: "/loan-flow",
  /** Main dashboard with tabs */
  APP: "/app",
  /** User profile / settings */
  PROFILE: "/profile",
  /** Privacy policy */
  PRIVACY_POLICY: "/privacy-policy",
  /** Terms & conditions */
  TERMS: "/terms",
} as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];
