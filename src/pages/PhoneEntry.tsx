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
import { useToast } from "@/hooks/use-toast";
import PageLayout from "@/components/shared/PageLayout";
import PageHeader from "@/components/shared/PageHeader";
import PrimaryButton from "@/components/shared/PrimaryButton";

type OtpApiPayload = {
  success?: boolean;
  message?: string;
  isBlocked?: boolean;
  data?: {
    message?: string;
    isBlocked?: boolean;
  };
};

const getPayloadMessage = (payload: OtpApiPayload | null, fallback: string) =>
  payload?.message?.trim() || payload?.data?.message?.trim() || fallback;

const getPayloadIsBlocked = (payload: OtpApiPayload | null) =>
  Boolean(payload?.isBlocked ?? payload?.data?.isBlocked);

const PhoneEntry = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { setPhone } = useApp();
  const [number, setNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const requestOtpApiUrl =
    import.meta.env.VITE_REQUEST_OTP_API_URL?.trim() ||
    "http://localhost:3000/api/send-otp";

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
      const response = await fetch(requestOtpApiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: number,
        }),
      });

      const payload = await response.json().catch(() => null) as OtpApiPayload | null;

      if (!response.ok || payload?.success === false) {
        const message = getPayloadMessage(payload, "We could not send the OTP right now. Please try again.");

        if (getPayloadIsBlocked(payload)) {
          toast({
            title: "OTP blocked for this number",
            description: "Please check your phone number and try again.",
            variant: "destructive",
          });
        }

        throw new Error(message);
      }

      setPhone(number);
      navigate(ROUTES.OTP);
    } catch (error) {
      console.error("Failed to request OTP", error);
      setSubmitError(error instanceof Error ? error.message : "We could not send the OTP right now. Please try again.");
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
