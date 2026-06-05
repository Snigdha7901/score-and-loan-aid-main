/**
 * OTPVerification — Verifies phone via OTP with consent checkboxes.
 *
 * SRP: OTP input + consent management.
 * DIP: Uses maskPhone from formatters, ROUTES from routes.
 */
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useApp } from "@/context/AppContext";
import { ROUTES } from "@/lib/routes";
import { maskPhone } from "@/lib/formatters";
import { useToast } from "@/hooks/use-toast";
import PageLayout from "@/components/shared/PageLayout";
import PageHeader from "@/components/shared/PageHeader";
import PrimaryButton from "@/components/shared/PrimaryButton";
import ConsentCheckbox from "@/components/shared/ConsentCheckbox";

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

const RESEND_COOLDOWN_SECONDS = 30;
const MAX_RESEND_ATTEMPTS = 3;

const OTPVerification = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { phone } = useApp();

  const [otp, setOtp] = useState("");
  const [consentBureau, setConsentBureau] = useState(true);
  const [consentLenders, setConsentLenders] = useState(true);
  const [consentComms, setConsentComms] = useState(true);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendAttempts, setResendAttempts] = useState(0);
  const [resendCooldown, setResendCooldown] = useState(RESEND_COOLDOWN_SECONDS);
  const [verifyError, setVerifyError] = useState("");

  const maskedPhone = maskPhone(phone);
  const canSubmit = Boolean(phone) && otp.length === 6 && consentBureau && consentLenders && !isVerifying;

  const verifyOtpApiUrl =
    import.meta.env.VITE_VERIFY_OTP_API_URL?.trim() ||
    "http://localhost:3000/api/verify-otp";

  const requestOtpApiUrl =
    import.meta.env.VITE_REQUEST_OTP_API_URL?.trim() ||
    "http://localhost:3000/api/send-otp";

  const canResend = Boolean(phone) && resendCooldown === 0 && resendAttempts < MAX_RESEND_ATTEMPTS && !isResending;

  useEffect(() => {
    if (resendCooldown <= 0) return;

    const timer = window.setInterval(() => {
      setResendCooldown((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  const handleVerify = async () => {
    if (!canSubmit) return;

    setIsVerifying(true);
    setVerifyError("");

    try {
      const response = await fetch(verifyOtpApiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone,
          otp,
        }),
      });

      const payload = await response.json().catch(() => null) as OtpApiPayload | null;

      if (!response.ok || payload?.success === false) {
        setOtp("");

        const message = getPayloadMessage(payload, "We could not verify the OTP right now. Please try again.");

        if (getPayloadIsBlocked(payload)) {
          toast({
            title: "Too many failed OTP attempts",
            description: "Please check your phone number and try again.",
            variant: "destructive",
          });

          navigate(ROUTES.PHONE, { replace: true });
          return;
        }

        throw new Error(message);
      }

      navigate(ROUTES.INTENT);
    } catch (error) {
      console.error("Failed to verify OTP", error);
      setOtp("");
      setVerifyError(error instanceof Error ? error.message : "We could not verify the OTP right now. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;

    setIsResending(true);
    setVerifyError("");

    try {
      const response = await fetch(requestOtpApiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ phone }),
      });

      const payload = await response.json().catch(() => null) as OtpApiPayload | null;

      if (!response.ok || payload?.success === false) {
        const message = getPayloadMessage(payload, "We could not resend the OTP right now. Please try again.");
        const retryAfter = Number(response.headers.get("Retry-After"));

        if (Number.isFinite(retryAfter) && retryAfter > 0) {
          setResendCooldown(Math.ceil(retryAfter));
        }

        if (getPayloadIsBlocked(payload)) {
          toast({
            title: "OTP blocked for this number",
            description: "Please check your phone number and try again.",
            variant: "destructive",
          });

          navigate(ROUTES.PHONE, { replace: true });
          return;
        }

        throw new Error(message);
      }

      setOtp("");
      setResendAttempts((current) => current + 1);
      setResendCooldown(RESEND_COOLDOWN_SECONDS);
      toast({
        title: "OTP resent",
        description: `A new code was sent to ${maskedPhone}.`,
      });
    } catch (error) {
      console.error("Failed to resend OTP", error);
      setVerifyError(error instanceof Error ? error.message : "We could not resend the OTP right now. Please try again.");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <PageLayout>
      <div className="flex-1 flex flex-col gap-6">
        <PageHeader
          title="Verify your number"
          subtitle={`Enter the 6-digit code sent to ${maskedPhone}`}
        />

        {/* OTP Input */}
        <div className="flex flex-col items-center gap-6 animate-scale-in">
          <InputOTP maxLength={6} value={otp} onChange={setOtp} pattern={REGEXP_ONLY_DIGITS}>
            <InputOTPGroup className="gap-2">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <InputOTPSlot
                  key={i}
                  index={i}
                  className="w-12 h-14 rounded-lg bg-card border-border text-foreground text-xl font-semibold transition-all duration-200"
                />
              ))}
            </InputOTPGroup>
          </InputOTP>

          <button
            className="text-primary text-sm font-medium hover:underline transition-all active:scale-95 disabled:text-muted-foreground disabled:no-underline"
            onClick={handleResend}
            disabled={!canResend}
          >
            {isResending
              ? "Sending..."
              : resendAttempts >= MAX_RESEND_ATTEMPTS
                ? "Resend limit reached"
                : resendCooldown > 0
                ? `Resend OTP (${resendCooldown}s)`
                : `Resend OTP (${MAX_RESEND_ATTEMPTS - resendAttempts} left)`}
          </button>
        </div>

        {verifyError && (
          <p className="text-xs text-destructive text-center animate-fade-in">
            {verifyError}
          </p>
        )}

        {/* Consent section */}
        <div className="space-y-3 mt-2 animate-fade-in" style={{ animationDelay: "200ms" }}>
          <p className="text-xs font-semibold text-foreground">By proceeding, you agree to:</p>

          <ConsentCheckbox checked={consentBureau} onChange={setConsentBureau}>
            I authorize CreditSathi to fetch my credit bureau report and store & use my personal data as per the{" "}
            <Link to={ROUTES.PRIVACY_POLICY} className="text-primary font-medium underline">Privacy Policy</Link>.
          </ConsentCheckbox>

          <ConsentCheckbox checked={consentLenders} onChange={setConsentLenders}>
            I consent to sharing my data with partner lenders for personalized loan offers and other financial products as per{" "}
            <Link to={ROUTES.TERMS} className="text-primary font-medium underline">Terms & Conditions</Link>.
          </ConsentCheckbox>

          <ConsentCheckbox checked={consentComms} onChange={setConsentComms}>
            I agree to receive transactional and promotional communications from CreditSathi via SMS, email & WhatsApp.
          </ConsentCheckbox>
        </div>

        <PrimaryButton onClick={handleVerify} disabled={!canSubmit}>
          {isVerifying ? "Verifying..." : "Verify & Continue"}
        </PrimaryButton>
      </div>
    </PageLayout>
  );
};

export default OTPVerification;
