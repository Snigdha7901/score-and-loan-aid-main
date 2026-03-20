/**
 * AppContext — Global application state using React Context.
 *
 * SRP: Manages user data, subscription status, and credit score refresh logic.
 * DIP: Depends on constants from src/lib/constants.ts, not hardcoded values.
 *
 * Provided by: src/App.tsx → Wraps entire app in <AppProvider>
 * Consumed by: Nearly every page and component via useApp() hook.
 */
import React, { createContext, useContext, useState, ReactNode } from "react";
import { REFRESH_COOLDOWN_DAYS, DEFAULT_CREDIT_SCORE, SCORE_RANGE } from "@/lib/constants";

/**
 * Shape of the global app state.
 * Each setter updates the corresponding field in context.
 */
interface AppState {
  /** Whether the user has an active ₹99/month subscription */
  isSubscribed: boolean;
  setIsSubscribed: (v: boolean) => void;

  /** User's full name as per PAN card */
  userName: string;
  setUserName: (v: string) => void;

  /** 10-character PAN number (e.g. ABCDE1234F) */
  panNumber: string;
  setPanNumber: (v: string) => void;

  /** Date of birth in YYYY-MM-DD format */
  dob: string;
  setDob: (v: string) => void;

  /** Credit score (currently mocked at 742) */
  creditScore: number;

  /** 10-digit Indian mobile number */
  phone: string;
  setPhone: (v: string) => void;

  /** Timestamp of last credit report pull */
  lastReportPull: Date;

  /**
   * Attempt to refresh the credit score.
   * Returns true if an actual refresh occurred (cooldown expired),
   * or false if the cooldown is still active.
   */
  refreshCreditScore: () => Promise<boolean>;

  /** Days remaining until next refresh is allowed */
  daysUntilRefresh: number;
}

const AppContext = createContext<AppState | null>(null);

/**
 * AppProvider — Wraps the app and provides global state to all children.
 * Must be placed above any component that calls useApp().
 */
export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [userName, setUserName] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const [creditScore, setCreditScore] = useState(DEFAULT_CREDIT_SCORE);
  const [lastReportPull, setLastReportPull] = useState(() => {
    /* Default: 3 days ago (simulates a recent pull for demo) */
    const d = new Date();
    d.setDate(d.getDate() - 3);
    return d;
  });

  /** Calculate days remaining in cooldown */
  const daysSincePull = Math.floor(
    (Date.now() - lastReportPull.getTime()) / (1000 * 60 * 60 * 24)
  );
  const daysUntilRefresh = Math.max(0, REFRESH_COOLDOWN_DAYS - daysSincePull);

  const refreshCreditScore = async (): Promise<boolean> => {
    /* Simulate network delay */
    await new Promise((r) => setTimeout(r, 1500));

    if (daysUntilRefresh > 0) return false;

    /* Actual refresh: randomize score slightly (mock) */
    const delta = Math.floor(Math.random() * 11) - 5;
    setCreditScore((prev) =>
      Math.max(SCORE_RANGE.min, Math.min(SCORE_RANGE.max, prev + delta))
    );
    setLastReportPull(new Date());
    return true;
  };

  return (
    <AppContext.Provider
      value={{
        isSubscribed, setIsSubscribed,
        userName, setUserName,
        panNumber, setPanNumber,
        dob, setDob,
        creditScore,
        phone, setPhone,
        lastReportPull,
        refreshCreditScore,
        daysUntilRefresh,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

/**
 * useApp — Hook to access global app state.
 * Throws if used outside of AppProvider.
 */
export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
