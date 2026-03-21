/**
 * IdentityVerification — 3-step identity flow: PAN → Name → DOB.
 *
 * SRP: Orchestrates the 3-step verification flow.
 * DIP: Uses PAN_REGEX and MIN_AGE from constants, ROUTES from routes.
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CreditCard, User, Calendar } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ROUTES } from "@/lib/routes";
import { PAN_REGEX, MIN_AGE } from "@/lib/constants";
import PageLayout from "@/components/shared/PageLayout";
import PageHeader from "@/components/shared/PageHeader";
import PrimaryButton from "@/components/shared/PrimaryButton";
import FormField from "@/components/shared/FormField";
import StepIndicator from "@/components/shared/StepIndicator";

/** Returns the latest allowed DOB (MIN_AGE years ago today) */
const getMaxDobDate = (): string => {
  const d = new Date();
  d.setFullYear(d.getFullYear() - MIN_AGE);
  return d.toISOString().split("T")[0];
};

const IdentityVerification = () => {
  const navigate = useNavigate();
  const { userName, setUserName, panNumber, setPanNumber, dob, setDob, phone } = useApp();

  const [step, setStep] = useState(1);
  const [pan, setPan] = useState(panNumber);
  const [name, setName] = useState(userName);
  const [localDob, setLocalDob] = useState(dob);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const submitPhoneApiUrl =
    import.meta.env.VITE_SUBMIT_PHONE_API_URL?.trim() ||
    "http://localhost:3000/api/submit-phone";

  /* Already verified → skip straight to paywall */
  if (userName.length > 2 && PAN_REGEX.test(panNumber) && dob.length > 0) {
    navigate(ROUTES.PAYWALL, { replace: true });
    return null;
  }

  /* --- Validation helpers --- */
  const isPanValid = PAN_REGEX.test(pan);
  const isNameValid = name.trim().length > 2;
  const isDobValid = localDob ? new Date(localDob) <= new Date(getMaxDobDate()) : false;

  /* --- Step handlers (save to context at each stage) --- */
  const handlePanSubmit = () => {
    if (!isPanValid) return;
    setSubmitError("");
    setPanNumber(pan);
    setStep(2);
  };

  const handleNameSubmit = () => {
    if (!isNameValid) return;
    setSubmitError("");
    setUserName(name.trim());
    setStep(3);
  };

  const handleDobSubmit = async () => {
    if (!isDobValid || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      if (!phone) {
        throw new Error("Phone number is missing from session");
      }

      const response = await fetch(submitPhoneApiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone,
          pan,
          dob: localDob,
          name: name.trim(),
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || payload?.success === false) {
        throw new Error(payload?.message || `submit-phone API returned ${response.status}`);
      }

      setPanNumber(pan);
      setUserName(name.trim());
      setDob(localDob);
      navigate(ROUTES.PAYWALL);
    } catch (error) {
      console.error("Failed to submit identity details", error);
      setSubmitError("We could not submit your details right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageLayout onBack={() => (step > 1 ? setStep(step - 1) : navigate(-1))}>
      <StepIndicator currentStep={step} totalSteps={3} />

      <div className="flex-1 flex flex-col gap-8" key={step}>
        {/* Step 1: PAN Number */}
        {step === 1 && (
          <div className="animate-fade-in">
            <PageHeader title="Enter your PAN number" subtitle="We need this to fetch your credit report securely" />
            <div className="space-y-4 mt-8">
              <FormField
                label="PAN Number"
                icon={<CreditCard className="w-4 h-4 text-muted-foreground" />}
                error={pan.length === 10 && !isPanValid ? "Enter a valid PAN (e.g. ABCDE1234F)" : undefined}
                inputProps={{
                  placeholder: "ABCDE1234F",
                  value: pan,
                  onChange: (e) => setPan(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10)),
                }}
                inputClassName="uppercase tracking-widest text-lg"
              />
              <PrimaryButton onClick={handlePanSubmit} disabled={!isPanValid} className="mt-4">
                Continue
              </PrimaryButton>
            </div>
          </div>
        )}

        {/* Step 2: Full Name */}
        {step === 2 && (
          <div className="animate-fade-in">
            <PageHeader title="Your full name" subtitle="Enter your name exactly as it appears on your PAN card" />
            <div className="space-y-4 mt-8">
              <FormField
                label="Full Name (As Per PAN)"
                icon={<User className="w-4 h-4 text-muted-foreground" />}
                inputProps={{
                  placeholder: "Enter your full name",
                  value: name,
                  onChange: (e) => setName(e.target.value),
                }}
              />
              <PrimaryButton onClick={handleNameSubmit} disabled={!isNameValid} className="mt-4">
                Continue
              </PrimaryButton>
            </div>
          </div>
        )}

        {/* Step 3: Date of Birth */}
        {step === 3 && (
          <div className="animate-fade-in">
            <PageHeader title="Date of birth" subtitle={`You must be at least ${MIN_AGE} years old to use CreditSathi`} />
            <div className="space-y-4 mt-8">
              <FormField
                label="Date of Birth"
                icon={<Calendar className="w-4 h-4 text-muted-foreground" />}
                error={localDob && !isDobValid ? `You must be at least ${MIN_AGE} years old` : undefined}
                inputProps={{
                  type: "date",
                  value: localDob,
                  max: getMaxDobDate(),
                  onChange: (e) => setLocalDob(e.target.value),
                }}
              />
              <PrimaryButton onClick={handleDobSubmit} disabled={!isDobValid || isSubmitting} className="mt-4">
                {isSubmitting ? "Submitting..." : "Verify & Continue"}
              </PrimaryButton>
            </div>
          </div>
        )}

        {submitError && (
          <p className="text-center text-destructive text-xs">
            {submitError}
          </p>
        )}

        <p className="text-center text-muted-foreground text-xs">
          Your data is encrypted and secure. We never share your information.
        </p>
      </div>
    </PageLayout>
  );
};

export default IdentityVerification;
