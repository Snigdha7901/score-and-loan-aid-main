/**
 * Profile.tsx — Settings/Profile page displaying saved user details.
 *
 * SRP: Renders read-only user profile information collected during onboarding.
 * DIP: Uses formatters from src/lib/formatters.ts instead of inline logic.
 *
 * Route: /profile (registered in src/App.tsx)
 */
import { User, CreditCard, Calendar, Phone, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { maskPan, formatDob, formatPhone } from "@/lib/formatters";
import PageLayout from "@/components/shared/PageLayout";
import PageHeader from "@/components/shared/PageHeader";
import AnimatedCard from "@/components/shared/AnimatedCard";

/** Single profile detail row — presentational only */
const DetailRow = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="flex items-center gap-4 py-4 border-b border-border last:border-b-0">
    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium text-foreground truncate">{value || "—"}</p>
    </div>
  </div>
);

const Profile = () => {
  const { userName, panNumber, dob, phone, creditScore } = useApp();

  return (
    <PageLayout>
      <PageHeader title="Your Profile" subtitle="Details saved during verification" />

      <div className="mt-8 space-y-4">
        {/* Personal Details Card */}
        <AnimatedCard index={0} className="bg-card rounded-2xl p-5 border border-border premium-shadow">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Personal Details
          </h2>
          <DetailRow icon={<User className="w-4 h-4 text-primary" />} label="Full Name" value={userName} />
          <DetailRow icon={<Phone className="w-4 h-4 text-primary" />} label="Mobile Number" value={formatPhone(phone)} />
          <DetailRow icon={<Calendar className="w-4 h-4 text-primary" />} label="Date of Birth" value={formatDob(dob)} />
        </AnimatedCard>

        {/* Verification Details Card */}
        <AnimatedCard index={1} className="bg-card rounded-2xl p-5 border border-border premium-shadow">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Verification
          </h2>
          <DetailRow icon={<CreditCard className="w-4 h-4 text-primary" />} label="PAN Number" value={maskPan(panNumber)} />
          <DetailRow icon={<ShieldCheck className="w-4 h-4 text-primary" />} label="Credit Score" value={creditScore ? String(creditScore) : "—"} />
        </AnimatedCard>

        <p className="text-center text-muted-foreground text-xs pt-4">
          Your data is encrypted and stored securely.
        </p>
      </div>
    </PageLayout>
  );
};

export default Profile;
