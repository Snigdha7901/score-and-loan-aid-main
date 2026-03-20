/**
 * mockData.ts — Static mock data for the prototype.
 *
 * All financial data here is fictional and used for UI demonstration only.
 * When a real backend is connected, these exports will be replaced by API calls.
 */

/* ─── Score History (6 months) ─────────────────────────────────────────── */
/** Monthly credit score snapshots for trend visualization */
export const mockScoreHistory = [
  { month: "Oct", score: 698 },
  { month: "Nov", score: 705 },
  { month: "Dec", score: 712 },
  { month: "Jan", score: 724 },
  { month: "Feb", score: 735 },
  { month: "Mar", score: 742 },
];

/* ─── Active Loans ─────────────────────────────────────────────────────── */
/** Active loan accounts with EMI details and repayment status */
export const mockLoans = [
  { id: 1, name: "HDFC Personal Loan", emi: 4200, due: "15 Mar 2026", status: "upcoming" as const, totalAmount: 200000, remaining: 84000, tenure: "48 months", startDate: "Jan 2023" },
  { id: 2, name: "Bajaj Finance EMI", emi: 2100, due: "08 Mar 2026", status: "overdue" as const, totalAmount: 50000, remaining: 12600, tenure: "24 months", startDate: "Sep 2024" },
  { id: 3, name: "ICICI Home Loan", emi: 18500, due: "20 Mar 2026", status: "upcoming" as const, totalAmount: 2500000, remaining: 2220000, tenure: "240 months", startDate: "Mar 2022" },
];

/* ─── Closed Loans ─────────────────────────────────────────────────────── */
/** Previously active loans that have been fully repaid */
export const mockClosedLoans = [
  { id: 4, name: "Axis Bank Personal Loan", totalAmount: 100000, closedDate: "Nov 2024", tenure: "12 months" },
  { id: 5, name: "Amazon Pay Later", totalAmount: 15000, closedDate: "Aug 2025", tenure: "6 months" },
];

/* ─── Credit Cards ─────────────────────────────────────────────────────── */
/** Active credit cards with billing and utilization data */
export const mockCreditCards = [
  { id: 1, name: "HDFC Regalia", bill: 12400, due: "22 Mar 2026", minDue: 2480, limit: 200000, used: 84000 },
  { id: 2, name: "SBI SimplySAVE", bill: 6800, due: "28 Mar 2026", minDue: 1360, limit: 50000, used: 22000 },
];

/* ─── Credit Report Summary ────────────────────────────────────────────── */
/** Aggregated credit report metrics (score, utilization, history) */
export const mockCreditReport = {
  score: 742,
  category: "Good" as const,
  activeLoans: 3,
  creditCards: 2,
  overduePayments: 1,
  utilization: 42,
  paymentHistory: 94,
  accountAge: "4 years 2 months",
  totalDebt: 2316600,
  closedLoans: 2,
};

/* ─── Credit Enquiries ─────────────────────────────────────────────────── */
/** History of hard enquiries made by lenders on the user's credit file */
export const mockCreditEnquiries = [
  { id: 1, lender: "HDFC Bank", type: "Personal Loan", date: "12 Jan 2026" },
  { id: 2, lender: "Bajaj Finserv", type: "Consumer Loan", date: "03 Nov 2025" },
  { id: 3, lender: "ICICI Bank", type: "Credit Card", date: "18 Aug 2025" },
  { id: 4, lender: "Axis Bank", type: "Personal Loan", date: "05 Mar 2025" },
  { id: 5, lender: "SBI Cards", type: "Credit Card", date: "22 Dec 2024" },
];

/* ─── Score Improvement Plan ───────────────────────────────────────────── */
/** Actionable steps to improve credit score, ordered by impact */
export const mockImprovementPlan = [
  { id: 1, action: "Pay ₹2,100 overdue EMI to Bajaj Finance", impact: "high" as const, done: false },
  { id: 2, action: "Reduce credit card usage below 30%", impact: "high" as const, done: false },
  { id: 3, action: "Avoid applying for new loans for 2 months", impact: "medium" as const, done: false },
  { id: 4, action: "Pay full credit card bills, not just minimum due", impact: "high" as const, done: true },
  { id: 5, action: "Keep old credit cards active", impact: "low" as const, done: true },
];

/* ─── Loan Offers ──────────────────────────────────────────────────────── */
/** Pre-approved loan offers from partner lenders */
export const mockLoanOffers = [
  { id: 1, lender: "HDFC Bank", rate: 10.5, maxAmount: 500000, tenure: "12–60 months" },
  { id: 2, lender: "Bajaj Finserv", rate: 11.0, maxAmount: 400000, tenure: "12–48 months" },
  { id: 3, lender: "ICICI Bank", rate: 10.75, maxAmount: 600000, tenure: "12–60 months" },
];

/* ─── AI Chat Messages ─────────────────────────────────────────────────── */
/** Pre-loaded conversation for the AI Credit Expert chat tab */
export const mockChatMessages = [
  {
    id: 1,
    sender: "bot" as const,
    text: "Hi 👋\nI analysed your credit report.\n\nYou can increase your score to 780–800 in the next few months if you follow these steps.",
    time: "10:30 AM",
  },
  {
    id: 2,
    sender: "bot" as const,
    text: "🔴 First priority: Pay your overdue ₹2,100 EMI to Bajaj Finance. This is hurting your score the most.",
    time: "10:30 AM",
  },
  {
    id: 3,
    sender: "user" as const,
    text: "How much will my score improve if I pay it?",
    time: "10:31 AM",
  },
  {
    id: 4,
    sender: "bot" as const,
    text: "Paying overdue amounts typically improves your score by 20–40 points within 30–45 days. Combined with reducing your credit card usage to below 30%, you could see a 50–70 point improvement! 🎯",
    time: "10:31 AM",
  },
  {
    id: 5,
    sender: "bot" as const,
    text: "Your credit card utilization is at 42% right now. Try to keep it below 30% — that's the sweet spot for a good score. 💳",
    time: "10:32 AM",
  },
];
