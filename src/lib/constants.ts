/**
 * constants.ts — App-wide constants and configuration values.
 *
 * SRP: Static values only. No logic, no side effects.
 *
 * Consumed by:
 *   - src/context/AppContext.tsx → REFRESH_COOLDOWN_DAYS
 *   - src/pages/PhoneEntry.tsx  → VALID_PHONE_PREFIXES
 *   - src/pages/IdentityVerification.tsx → PAN_REGEX, MIN_AGE
 */

/** Minimum days between credit score refreshes */
export const REFRESH_COOLDOWN_DAYS = 10;

/** Valid Indian mobile number first digits */
export const VALID_PHONE_PREFIXES = ["6", "7", "8", "9"] as const;

/** PAN card format: 5 uppercase letters, 4 digits, 1 uppercase letter */
export const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

/** Minimum age required to use the app */
export const MIN_AGE = 18;

/** Maximum width for mobile app shell in pixels */
export const APP_MAX_WIDTH = 390;

/** Default credit score for new users */
export const DEFAULT_CREDIT_SCORE = 742;

/** Credit score range boundaries */
export const SCORE_RANGE = { min: 300, max: 900 } as const;
