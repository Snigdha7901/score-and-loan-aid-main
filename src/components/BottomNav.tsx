/**
 * BottomNav — Tab bar for the main app screen.
 * 
 * SRP: Renders bottom navigation tabs. No routing logic.
 * Open/Closed: Add new tabs to the TABS array without modifying render logic.
 */
import { Home, Receipt, FileText, MessageCircle, LucideIcon } from "lucide-react";

type Tab = "home" | "pay" | "report" | "score";

interface TabConfig {
  id: Tab;
  label: string;
  icon: LucideIcon;
}

/** Tab definitions — extend this array for new tabs */
const TABS: TabConfig[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "pay", label: "Pay Bills", icon: Receipt },
  { id: "report", label: "Report", icon: FileText },
  { id: "score", label: "AI Expert", icon: MessageCircle },
];

interface BottomNavProps {
  active: Tab;
  onChange: (tab: Tab) => void;
}

const BottomNav = ({ active, onChange }: BottomNavProps) => (
  <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-card/95 backdrop-blur-lg border-t border-border px-2 pb-safe premium-shadow">
    <div className="flex items-center justify-around py-2">
      {TABS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 ${
            active === id
              ? "text-primary bg-primary/8 scale-105"
              : "text-muted-foreground hover:text-foreground active:scale-95"
          }`}
        >
          <Icon className={`w-5 h-5 transition-all ${active === id ? "stroke-[2.5]" : ""}`} />
          <span className="text-[10px] font-semibold">{label}</span>
        </button>
      ))}
    </div>
  </div>
);

export default BottomNav;
export type { Tab };
