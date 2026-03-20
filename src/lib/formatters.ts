/**
 * formatters.ts — Pure formatting utility functions.
 *
 * SRP: Data formatting only. No side effects, no component rendering.
 *
 * Each function is independently testable and reusable across the app.
 *
 * Consumed by:
 *   - src/pages/Profile.tsx           → maskPan, formatDob, formatPhone
 *   - src/components/HomeTab.tsx      → formatCurrency
 *   - src/components/CreditReportTab  → formatCurrency
 *   - src/components/PayBillsTab      → formatCurrency
 */

/** Format a number as Indian Rupee currency string (e.g. 1,23,456) */
export const formatCurrency = (amount: number): string =>
  `₹${amount.toLocaleString("en-IN")}`;

/** Mask PAN number: ABCDE1234F → ABCD••••4F */
export const maskPan = (pan: string): string => {
  if (pan.length < 10) return pan || "—";
  return `${pan.slice(0, 4)}••••${pan.slice(8)}`;
};

/** Format ISO date (YYYY-MM-DD) to Indian format (DD/MM/YYYY) */
export const formatDob = (dob: string): string => {
  if (!dob) return "—";
  const [y, m, d] = dob.split("-");
  return `${d}/${m}/${y}`;
};

/** Format 10-digit phone with +91 country code and spacing */
export const formatPhone = (phone: string): string => {
  if (!phone) return "—";
  return `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`;
};

/** Mask phone for display: 9876543210 → +91 98****3210 */
export const maskPhone = (phone: string): string => {
  if (!phone) return "+91 98****1234";
  return `+91 ${phone.slice(0, 2)}****${phone.slice(-4)}`;
};
