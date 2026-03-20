/**
 * AppMain.tsx — Main dashboard shell with bottom tab navigation.
 *
 * Renders one of four tab views based on the active tab state.
 * The BottomNav component handles tab switching.
 *
 * Route: /app (registered in src/App.tsx)
 *
 * Tab views:
 *   - "home"   → src/components/HomeTab.tsx       (dashboard overview)
 *   - "pay"    → src/components/PayBillsTab.tsx    (bills & EMI payments)
 *   - "report" → src/components/CreditReportTab.tsx (detailed credit report)
 *   - "score"  → src/components/IncreaseScoreTab.tsx (AI credit expert chat)
 *
 * Dependencies:
 *   - src/components/BottomNav.tsx → Tab bar UI and Tab type export
 */
import { useState } from "react";
import BottomNav, { type Tab } from "@/components/BottomNav";
import HomeTab from "@/components/HomeTab";
import PayBillsTab from "@/components/PayBillsTab";
import CreditReportTab from "@/components/CreditReportTab";
import IncreaseScoreTab from "@/components/IncreaseScoreTab";

const AppMain = () => {
  /** Currently active tab — determines which content view is rendered */
  const [activeTab, setActiveTab] = useState<Tab>("home");

  return (
    <div className="app-container min-h-screen">
      {/* Conditionally render the active tab's content */}
      {activeTab === "home" && <HomeTab />}
      {activeTab === "pay" && <PayBillsTab />}
      {activeTab === "report" && <CreditReportTab />}
      {activeTab === "score" && <IncreaseScoreTab />}

      {/* Fixed bottom navigation bar */}
      <BottomNav active={activeTab} onChange={setActiveTab} />
    </div>
  );
};

export default AppMain;
