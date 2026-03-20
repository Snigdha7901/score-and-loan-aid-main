/**
 * EnquiryRow — Single credit enquiry item.
 *
 * SRP: Renders one hard enquiry record.
 *
 * Used by: src/components/CreditReportTab.tsx
 */
import { Search } from "lucide-react";
import AnimatedCard from "@/components/shared/AnimatedCard";

interface EnquiryRowProps {
  enquiry: {
    id: number;
    lender: string;
    type: string;
    date: string;
  };
  index: number;
}

const EnquiryRow = ({ enquiry, index }: EnquiryRowProps) => (
  <AnimatedCard index={index} className="gradient-card rounded-xl p-4 border border-border flex items-center gap-3">
    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
      <Search className="w-3.5 h-3.5 text-muted-foreground" />
    </div>
    <div className="flex-1">
      <div className="text-sm font-medium text-foreground">{enquiry.lender}</div>
      <div className="text-xs text-muted-foreground">{enquiry.type}</div>
    </div>
    <span className="text-xs text-muted-foreground">{enquiry.date}</span>
  </AnimatedCard>
);

export default EnquiryRow;
