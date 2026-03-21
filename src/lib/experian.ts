import { mockCreditEnquiries, mockCreditReport, mockCreditCards, mockLoans, mockClosedLoans } from "@/data/mockData";

type ExperianPrimitive = string | number | null | undefined;

interface ExperianAccountHistory {
  Year?: number;
  Month?: number;
  Days_Past_Due?: number | string;
}

interface ExperianAccount {
  Subscriber_Name?: string;
  Account_Number?: string;
  Portfolio_Type?: string;
  Account_Type?: number | string;
  Open_Date?: ExperianPrimitive;
  Credit_Limit_Amount?: ExperianPrimitive;
  Highest_Credit_or_Original_Loan_Amount?: ExperianPrimitive;
  Scheduled_Monthly_Payment_Amount?: ExperianPrimitive;
  Account_Status?: number | string;
  Current_Balance?: ExperianPrimitive;
  Amount_Past_Due?: ExperianPrimitive;
  Date_Reported?: ExperianPrimitive;
  Date_Closed?: ExperianPrimitive;
  Date_of_Last_Payment?: ExperianPrimitive;
  Terms_Duration?: ExperianPrimitive;
  Terms_Frequency?: ExperianPrimitive;
  Repayment_Tenure?: ExperianPrimitive;
  CAIS_Account_History?: ExperianAccountHistory[];
}

interface ExperianEnquiry {
  Subscriber_Name?: string;
  Date_of_Request?: ExperianPrimitive;
  Finance_Purpose?: number | string;
  Enquiry_Reason?: number | string;
}

interface ExperianApiResponse {
  data?: {
    name?: string;
    mobile?: string;
    pan?: string;
    credit_score?: ExperianPrimitive;
    credit_report?: {
      CreditProfileHeader?: {
        ReportDate?: ExperianPrimitive;
      };
      SCORE?: {
        FCIREXScore?: ExperianPrimitive;
      };
      CAIS_Account?: {
        CAIS_Summary?: {
          Total_Outstanding_Balance?: {
            Outstanding_Balance_All?: ExperianPrimitive;
          };
        };
        CAIS_Account_DETAILS?: ExperianAccount[];
      };
      CAPS?: {
        CAPS_Application_Details?: ExperianEnquiry[];
      };
    };
  };
}

export interface ExperianRequestPayload {
  mobile: string;
  pan: string;
  dob: string;
  name: string;
}

export interface NormalizedCardAccount {
  id: number;
  name: string;
  bill: number;
  due: string;
  used: number;
  limit: number;
  billLabel?: string;
  dueLabel?: string;
}

export interface NormalizedLoanAccount {
  id: number;
  name: string;
  emi: number;
  due: string;
  status: "overdue" | "upcoming";
  remaining: number;
  tenure: string;
  paymentLabel?: string;
  dueLabel?: string;
  balanceLabel?: string;
}

export interface NormalizedClosedLoan {
  id: number;
  name: string;
  totalAmount: number;
  closedDate: string;
  tenure: string;
}

export interface NormalizedEnquiry {
  id: number;
  lender: string;
  type: string;
  date: string;
}

export interface NormalizedCreditReport {
  score: number;
  category: string;
  activeLoans: number;
  creditCards: number;
  overduePayments: number;
  utilization: number;
  paymentHistory: number;
  accountAge: string;
  totalDebt: number;
  closedLoans: number;
  userName: string;
  phone: string;
  pan: string;
  lastReportPull: Date;
  creditCardsList: NormalizedCardAccount[];
  activeLoansList: NormalizedLoanAccount[];
  closedLoansList: NormalizedClosedLoan[];
  enquiries: NormalizedEnquiry[];
}

export interface FetchExperianResult {
  report: NormalizedCreditReport;
  rawResponse: ExperianApiResponse;
  requestPayload: ExperianRequestPayload;
}

const ACCOUNT_STATUS_CLOSED = 13;
const DEFAULT_PROVIDER_DATE = new Date();

const asNumber = (value: ExperianPrimitive): number => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return 0;
    const parsed = Number(trimmed);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
};

const parseExperianDate = (value: ExperianPrimitive): Date | null => {
  const raw = String(value ?? "").trim();
  if (!/^\d{8}$/.test(raw)) return null;

  const year = Number(raw.slice(0, 4));
  const monthIndex = Number(raw.slice(4, 6)) - 1;
  const day = Number(raw.slice(6, 8));
  const date = new Date(year, monthIndex, day);

  return Number.isNaN(date.getTime()) ? null : date;
};

const formatDate = (value: ExperianPrimitive, fallback = "—"): string => {
  const date = parseExperianDate(value);
  return date
    ? date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : fallback;
};

export const getScoreCategory = (score: number): string => {
  if (score >= 750) return "Excellent";
  if (score >= 650) return "Good";
  if (score >= 550) return "Fair";
  return "Poor";
};

const getAccountName = (account: ExperianAccount, fallbackPrefix: string): string => {
  const subscriberName = (account.Subscriber_Name ?? "").trim();
  const accountNumber = (account.Account_Number ?? "").trim();
  const lastFour = accountNumber ? accountNumber.slice(-4) : "0000";
  const maskedSubscriber = /X{3,}/i.test(subscriberName) || !subscriberName;

  return maskedSubscriber ? `${fallbackPrefix} • ${lastFour}` : subscriberName;
};

const getTenureLabel = (account: ExperianAccount): string => {
  const duration = asNumber(account.Terms_Duration) || asNumber(account.Repayment_Tenure);
  const frequency = (account.Terms_Frequency ?? "").toString().trim();

  if (!duration) return "—";
  if (frequency === "M") return `${duration} months`;
  return `${duration}`;
};

const getAccountAge = (accounts: ExperianAccount[], referenceDate: Date): string => {
  const openDates = accounts
    .map((account) => parseExperianDate(account.Open_Date))
    .filter((date): date is Date => Boolean(date))
    .sort((a, b) => a.getTime() - b.getTime());

  if (!openDates.length) return mockCreditReport.accountAge;

  const oldest = openDates[0];
  let months = (referenceDate.getFullYear() - oldest.getFullYear()) * 12;
  months += referenceDate.getMonth() - oldest.getMonth();

  if (referenceDate.getDate() < oldest.getDate()) months -= 1;
  if (months < 0) months = 0;

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  return `${years} year${years === 1 ? "" : "s"} ${remainingMonths} month${remainingMonths === 1 ? "" : "s"}`;
};

const getPaymentHistory = (accounts: ExperianAccount[]): number => {
  const allHistory = accounts.flatMap((account) => account.CAIS_Account_History ?? []);
  const historyWithValues = allHistory.filter((entry) => entry.Days_Past_Due !== undefined && entry.Days_Past_Due !== null && entry.Days_Past_Due !== "");

  if (!historyWithValues.length) return mockCreditReport.paymentHistory;

  const onTimeCount = historyWithValues.filter((entry) => asNumber(entry.Days_Past_Due) === 0).length;
  return Math.round((onTimeCount / historyWithValues.length) * 100);
};

const getUtilization = (cards: ExperianAccount[]): number => {
  const totalUsed = cards.reduce((sum, card) => sum + Math.max(0, asNumber(card.Current_Balance)), 0);
  const totalLimit = cards.reduce((sum, card) => {
    const limit = asNumber(card.Credit_Limit_Amount) || asNumber(card.Highest_Credit_or_Original_Loan_Amount);
    return sum + Math.max(0, limit);
  }, 0);

  if (!totalLimit) return mockCreditReport.utilization;
  return Math.round((totalUsed / totalLimit) * 100);
};

const getEnquiryType = (enquiry: ExperianEnquiry): string => {
  const financePurpose = (enquiry.Finance_Purpose ?? "").toString().trim();
  const enquiryReason = (enquiry.Enquiry_Reason ?? "").toString().trim();

  if (financePurpose) return `Finance purpose ${financePurpose}`;
  if (enquiryReason) return `Enquiry reason ${enquiryReason}`;
  return "Credit enquiry";
};

export const getFallbackCreditReport = (): NormalizedCreditReport => ({
  ...mockCreditReport,
  userName: "",
  phone: "",
  pan: "",
  lastReportPull: DEFAULT_PROVIDER_DATE,
  creditCardsList: mockCreditCards,
  activeLoansList: mockLoans,
  closedLoansList: mockClosedLoans,
  enquiries: mockCreditEnquiries,
});

export const buildExperianRequestPayload = ({
  phone,
  pan,
  dob,
  name,
}: {
  phone?: string;
  pan?: string;
  dob?: string;
  name?: string;
}): ExperianRequestPayload => ({
  mobile: phone ?? "",
  pan: pan ?? "",
  dob: dob ?? "",
  name: name?.trim() ?? "",
});

export const fetchExperianReport = async (
  url: string,
  requestPayload: ExperianRequestPayload,
): Promise<FetchExperianResult> => {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestPayload),
  });
  if (!response.ok) {
    throw new Error(`Experian API returned ${response.status}`);
  }

  const payload = (await response.json()) as ExperianApiResponse;
  console.log("Experian API response", {
    url,
    method: "POST",
    requestBody: requestPayload,
    status: response.status,
    payload,
  });
  const reportRoot = payload.data?.credit_report;
  const accounts = reportRoot?.CAIS_Account?.CAIS_Account_DETAILS ?? [];
  const enquiries = reportRoot?.CAPS?.CAPS_Application_Details ?? [];
  const reportDate =
    parseExperianDate(reportRoot?.CreditProfileHeader?.ReportDate) ??
    DEFAULT_PROVIDER_DATE;

  const closedAccounts = accounts.filter((account) =>
    asNumber(account.Account_Status) === ACCOUNT_STATUS_CLOSED || Boolean(parseExperianDate(account.Date_Closed))
  );
  const activeAccounts = accounts.filter((account) => !closedAccounts.includes(account));
  const revolvingAccounts = activeAccounts.filter((account) => (account.Portfolio_Type ?? "").toString().trim() === "R");
  const installmentAccounts = activeAccounts.filter((account) => (account.Portfolio_Type ?? "").toString().trim() !== "R");

  const creditCardsList = revolvingAccounts.map((account, index) => {
    const currentBalance = Math.max(0, asNumber(account.Current_Balance));
    const limit = Math.max(
      currentBalance || 1,
      asNumber(account.Credit_Limit_Amount) || asNumber(account.Highest_Credit_or_Original_Loan_Amount) || 1
    );

    return {
      id: index + 1,
      name: getAccountName(account, "Credit Account"),
      bill: currentBalance,
      due: formatDate(account.Date_Reported, "Latest bureau update"),
      used: currentBalance,
      limit,
      billLabel: "Outstanding",
      dueLabel: "Updated",
    };
  });

  const activeLoansList = installmentAccounts.map((account, index) => ({
    id: index + 1,
    name: getAccountName(account, "Loan Account"),
    emi: Math.max(0, asNumber(account.Scheduled_Monthly_Payment_Amount)),
    due: formatDate(account.Date_Reported, "Latest bureau update"),
    status: asNumber(account.Amount_Past_Due) > 0 ? "overdue" : "upcoming",
    remaining: Math.max(0, asNumber(account.Current_Balance)),
    tenure: getTenureLabel(account),
    paymentLabel: "EMI",
    dueLabel: "Updated",
    balanceLabel: "Outstanding",
  }));

  const closedLoansList = closedAccounts.map((account, index) => ({
    id: index + 1,
    name: getAccountName(account, "Closed Account"),
    totalAmount: Math.max(
      0,
      asNumber(account.Highest_Credit_or_Original_Loan_Amount) || asNumber(account.Credit_Limit_Amount)
    ),
    closedDate: formatDate(account.Date_Closed),
    tenure: getTenureLabel(account),
  }));

  const normalizedEnquiries = enquiries.map((enquiry, index) => ({
    id: index + 1,
    lender: ((enquiry.Subscriber_Name ?? "").trim() || "Experian subscriber").replace(/X{3,}/gi, "Subscriber"),
    type: getEnquiryType(enquiry),
    date: formatDate(enquiry.Date_of_Request),
  }));

  const score = Math.max(
    300,
    asNumber(payload.data?.credit_score) || asNumber(reportRoot?.SCORE?.FCIREXScore) || mockCreditReport.score
  );

  return {
    rawResponse: payload,
    requestPayload,
    report: {
    score,
    category: getScoreCategory(score),
    activeLoans: activeLoansList.length,
    creditCards: creditCardsList.length,
    overduePayments: activeAccounts.filter((account) => asNumber(account.Amount_Past_Due) > 0).length,
    utilization: getUtilization(revolvingAccounts),
    paymentHistory: getPaymentHistory(accounts),
    accountAge: getAccountAge(accounts, reportDate),
    totalDebt: Math.max(
      0,
      asNumber(reportRoot?.CAIS_Account?.CAIS_Summary?.Total_Outstanding_Balance?.Outstanding_Balance_All)
    ),
    closedLoans: closedLoansList.length,
    userName: payload.data?.name ?? "",
    phone: payload.data?.mobile ?? "",
    pan: payload.data?.pan ?? "",
    lastReportPull: reportDate,
    creditCardsList,
    activeLoansList,
    closedLoansList,
    enquiries: normalizedEnquiries,
    },
  };
};
