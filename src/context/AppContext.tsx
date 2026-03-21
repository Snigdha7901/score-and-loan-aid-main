/**
 * AppContext — Global application state using React Context.
 *
 * SRP: Manages user data, subscription status, and credit score refresh logic.
 * DIP: Depends on constants from src/lib/constants.ts, not hardcoded values.
 *
 * Provided by: src/App.tsx → Wraps entire app in <AppProvider>
 * Consumed by: Nearly every page and component via useApp() hook.
 */
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { REFRESH_COOLDOWN_DAYS, DEFAULT_CREDIT_SCORE, SCORE_RANGE } from "@/lib/constants";
import {
  buildExperianRequestPayload,
  fetchExperianReport,
  getFallbackCreditReport,
  getScoreCategory,
  type ExperianRequestPayload,
  type NormalizedCreditReport,
} from "@/lib/experian";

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

  /** Normalized credit report data used across dashboard and report pages */
  creditReport: NormalizedCreditReport;

  /** Whether the Experian report is being loaded */
  isCreditReportLoading: boolean;

  /** Data source currently powering the credit report */
  creditReportSource: "mock" | "experian";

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

  /** Load the Experian report into state and session storage */
  loadCreditReport: (force?: boolean) => Promise<boolean>;

  /** Days remaining until next refresh is allowed */
  daysUntilRefresh: number;
}

const AppContext = createContext<AppState | null>(null);

const fallbackCreditReport = getFallbackCreditReport();
const PHONE_STORAGE_KEY = "creditsathi_phone";
const USER_NAME_STORAGE_KEY = "creditsathi_user_name";
const PAN_STORAGE_KEY = "creditsathi_pan";
const DOB_STORAGE_KEY = "creditsathi_dob";
const EXPERIAN_REPORT_STORAGE_KEY = "creditsathi_experian_report";
const EXPERIAN_RAW_RESPONSE_STORAGE_KEY = "creditsathi_experian_raw_response";
const EXPERIAN_REQUEST_PAYLOAD_STORAGE_KEY = "creditsathi_experian_request_payload";

const readStoredCreditReport = (): NormalizedCreditReport => {
  if (typeof window === "undefined") return fallbackCreditReport;

  const stored = window.sessionStorage.getItem(EXPERIAN_REPORT_STORAGE_KEY);
  if (!stored) return fallbackCreditReport;

  try {
    const parsed = JSON.parse(stored) as NormalizedCreditReport & { lastReportPull?: string };
    return {
      ...parsed,
      lastReportPull: parsed.lastReportPull ? new Date(parsed.lastReportPull) : fallbackCreditReport.lastReportPull,
    };
  } catch {
    return fallbackCreditReport;
  }
};

const readStoredRequestPayload = (): ExperianRequestPayload | null => {
  if (typeof window === "undefined") return null;

  const stored = window.sessionStorage.getItem(EXPERIAN_REQUEST_PAYLOAD_STORAGE_KEY);
  if (!stored) return null;

  try {
    return JSON.parse(stored) as ExperianRequestPayload;
  } catch {
    return null;
  }
};

/**
 * AppProvider — Wraps the app and provides global state to all children.
 * Must be placed above any component that calls useApp().
 */
export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [userName, setUserName] = useState(() => {
    if (typeof window === "undefined") return "";
    return window.sessionStorage.getItem(USER_NAME_STORAGE_KEY) ?? "";
  });
  const [panNumber, setPanNumber] = useState(() => {
    if (typeof window === "undefined") return "";
    return window.sessionStorage.getItem(PAN_STORAGE_KEY) ?? "";
  });
  const [dob, setDob] = useState(() => {
    if (typeof window === "undefined") return "";
    return window.sessionStorage.getItem(DOB_STORAGE_KEY) ?? "";
  });
  const [phone, setPhone] = useState(() => {
    if (typeof window === "undefined") return "";
    return window.sessionStorage.getItem(PHONE_STORAGE_KEY) ?? "";
  });
  const [creditScore, setCreditScore] = useState(DEFAULT_CREDIT_SCORE);
  const [creditReport, setCreditReport] = useState<NormalizedCreditReport>(readStoredCreditReport);
  const [creditReportSource, setCreditReportSource] = useState<"mock" | "experian">(
    () => (typeof window !== "undefined" && window.sessionStorage.getItem(EXPERIAN_REPORT_STORAGE_KEY) ? "experian" : "mock"),
  );
  const [isCreditReportLoading, setIsCreditReportLoading] = useState(false);
  const [lastReportPull, setLastReportPull] = useState(readStoredCreditReport().lastReportPull);

  /** Calculate days remaining in cooldown */
  const daysSincePull = Math.floor(
    (Date.now() - lastReportPull.getTime()) / (1000 * 60 * 60 * 24)
  );
  const daysUntilRefresh = Math.max(0, REFRESH_COOLDOWN_DAYS - daysSincePull);

  const experianApiUrl = import.meta.env.VITE_EXPERIAN_API_URL?.trim();

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (phone) {
      window.sessionStorage.setItem(PHONE_STORAGE_KEY, phone);
      return;
    }

    window.sessionStorage.removeItem(PHONE_STORAGE_KEY);
  }, [phone]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (userName) {
      window.sessionStorage.setItem(USER_NAME_STORAGE_KEY, userName);
      return;
    }
    window.sessionStorage.removeItem(USER_NAME_STORAGE_KEY);
  }, [userName]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (panNumber) {
      window.sessionStorage.setItem(PAN_STORAGE_KEY, panNumber);
      return;
    }
    window.sessionStorage.removeItem(PAN_STORAGE_KEY);
  }, [panNumber]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (dob) {
      window.sessionStorage.setItem(DOB_STORAGE_KEY, dob);
      return;
    }
    window.sessionStorage.removeItem(DOB_STORAGE_KEY);
  }, [dob]);

  const getCurrentRequestPayload = useCallback(() => buildExperianRequestPayload({
    phone,
    pan: panNumber,
    dob,
    name: userName,
  }), [dob, panNumber, phone, userName]);

  const applyCreditReport = useCallback((report: NormalizedCreditReport, source: "mock" | "experian") => {
    setCreditReport(report);
    setCreditReportSource(source);
    setCreditScore(report.score);
    setLastReportPull(report.lastReportPull);
    if (report.userName) setUserName(report.userName);
    if (report.pan) setPanNumber(report.pan);
    if (report.phone) setPhone(report.phone);
  }, []);

  const loadCreditReport = useCallback(async (force = false): Promise<boolean> => {
    if (!experianApiUrl) return false;

    const requestPayload = getCurrentRequestPayload();
    const storedPayload = readStoredRequestPayload();
    const hasMatchingCachedPayload =
      !force &&
      storedPayload &&
      JSON.stringify(storedPayload) === JSON.stringify(requestPayload) &&
      typeof window !== "undefined" &&
      Boolean(window.sessionStorage.getItem(EXPERIAN_REPORT_STORAGE_KEY));

    if (hasMatchingCachedPayload) {
      const cachedReport = readStoredCreditReport();
      applyCreditReport(cachedReport, "experian");
      return true;
    }

    setIsCreditReportLoading(true);
    try {
      const { report, rawResponse } = await fetchExperianReport(experianApiUrl, requestPayload);
      applyCreditReport(report, "experian");

      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(EXPERIAN_REPORT_STORAGE_KEY, JSON.stringify(report));
        window.sessionStorage.setItem(EXPERIAN_RAW_RESPONSE_STORAGE_KEY, JSON.stringify(rawResponse));
        window.sessionStorage.setItem(EXPERIAN_REQUEST_PAYLOAD_STORAGE_KEY, JSON.stringify(requestPayload));
      }

      return true;
    } catch (error) {
      console.error("Failed to load Experian report", error);
      if (force) applyCreditReport(fallbackCreditReport, "mock");
      return false;
    } finally {
      setIsCreditReportLoading(false);
    }
  }, [applyCreditReport, experianApiUrl, getCurrentRequestPayload]);

  const refreshCreditScore = useCallback(async (): Promise<boolean> => {
    if (daysUntilRefresh > 0) return false;

    if (experianApiUrl) {
      return loadCreditReport(true);
    }

    await new Promise((r) => setTimeout(r, 1500));

    const delta = Math.floor(Math.random() * 11) - 5;
    const nextScore = Math.max(SCORE_RANGE.min, Math.min(SCORE_RANGE.max, creditScore + delta));
    setCreditScore(nextScore);
    setCreditReport((prev) => ({
      ...prev,
      score: nextScore,
      category: getScoreCategory(nextScore),
      lastReportPull: new Date(),
    }));
    setLastReportPull(new Date());
    return true;
  }, [creditScore, daysUntilRefresh, experianApiUrl, loadCreditReport]);

  const contextValue = useMemo(() => ({
    isSubscribed, setIsSubscribed,
    userName, setUserName,
    panNumber, setPanNumber,
    dob, setDob,
    creditScore,
    creditReport,
    isCreditReportLoading,
    creditReportSource,
    phone, setPhone,
    lastReportPull,
    refreshCreditScore,
    loadCreditReport,
    daysUntilRefresh,
  }), [
    isSubscribed,
    userName,
    panNumber,
    dob,
    creditScore,
    creditReport,
    isCreditReportLoading,
    creditReportSource,
    phone,
    lastReportPull,
    refreshCreditScore,
    loadCreditReport,
    daysUntilRefresh,
  ]);

  return (
    <AppContext.Provider value={contextValue}>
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
