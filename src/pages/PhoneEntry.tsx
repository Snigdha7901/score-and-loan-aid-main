/**
 * PhoneEntry — Collects and validates Indian mobile number.
 *
 * SRP: Phone input with Indian number validation only.
 * DIP: Uses VALID_PHONE_PREFIXES from constants, not hardcoded values.
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useApp } from "@/context/AppContext";
import { ROUTES } from "@/lib/routes";
import { VALID_PHONE_PREFIXES } from "@/lib/constants";
import PageLayout from "@/components/shared/PageLayout";
import PageHeader from "@/components/shared/PageHeader";
import PrimaryButton from "@/components/shared/PrimaryButton";

const normalizeDob = (value: unknown): string => {
  const raw = String(value ?? "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
  if (/^\d{8}$/.test(raw)) return `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}`;
  return "";
};

const getSubmitField = (payload: unknown, keys: string[]): string => {
  if (!payload || typeof payload !== "object") return "";

  const record = payload as Record<string, unknown>;
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number") return String(value);
  }

  if (record.data && typeof record.data === "object") {
    return getSubmitField(record.data, keys);
  }

  return "";
};

const PhoneEntry = () => {
  const navigate = useNavigate();
  const { setPhone, setPanNumber, setUserName, setDob } = useApp();
  const [number, setNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const submitPhoneApiUrl =
    import.meta.env.VITE_SUBMIT_PHONE_API_URL?.trim() ||
    "http://localhost:3000/api/submit-phone";

  const isValid = number.length === 10 && VALID_PHONE_PREFIXES.includes(number[0] as typeof VALID_PHONE_PREFIXES[number]);
  const showError = number.length === 10 && !isValid;

  const handleContinue = async () => {
    if (!isValid || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");

    if (typeof window !== "undefined") {
      window.sessionStorage.clear();
    }

    try {
      const response = await fetch(submitPhoneApiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: number,
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || payload?.success === false) {
        throw new Error(payload?.message || `submit-phone API returned ${response.status}`);
      }

      setPhone(number);
      const returnedPan = getSubmitField(payload, ["pan", "pan_number", "panNumber"]);
      const returnedName = getSubmitField(payload, ["name", "full_name", "fullName"]);
      const returnedDob = normalizeDob(getSubmitField(payload, ["dob", "date_of_birth", "dateOfBirth"]));

      if (returnedPan) setPanNumber(returnedPan.toUpperCase());
      if (returnedName) setUserName(returnedName);
      if (returnedDob) setDob(returnedDob);

      navigate(ROUTES.OTP);
    } catch (error) {
      console.error("Failed to submit phone number", error);
      setSubmitError("We could not verify your mobile number right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageLayout>
      <div className="flex-1 flex flex-col gap-8">
        <PageHeader
          title="Enter your mobile number"
          subtitle="We'll send you a verification code"
        />

        <div className="space-y-4 animate-slide-up" style={{ animationDelay: "100ms" }}>
          {/* Phone input with +91 prefix */}
          <div className="flex items-center gap-3 bg-card rounded-xl p-4 border border-border transition-all duration-200 focus-within:border-primary/50 focus-within:shadow-[0_0_0_3px_hsl(32,80%,48%,0.1)]">
            <div className="flex items-center gap-2 text-muted-foreground border-r border-border pr-3">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium text-foreground">+91</span>
            </div>
            <Input
              type="tel"
              inputMode="numeric"
              placeholder="Enter 10-digit number"
              value={number}
              onChange={(e) => setNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
              className="border-0 bg-transparent text-foreground text-lg p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0"
            />
          </div>

          {showError && (
            <p className="text-xs text-destructive animate-fade-in">
              Indian mobile numbers must start with 6, 7, 8 or 9
            </p>
          )}

          {submitError && (
            <p className="text-xs text-destructive animate-fade-in">
              {submitError}
            </p>
          )}

          <PrimaryButton onClick={handleContinue} disabled={!isValid || isSubmitting}>
            {isSubmitting ? "Submitting..." : "Continue"}
          </PrimaryButton>

          <p className="text-center text-muted-foreground text-xs">
            We will verify via OTP. Standard SMS charges may apply.
          </p>
        </div>
      </div>
    </PageLayout>
  );
};

export default PhoneEntry;
