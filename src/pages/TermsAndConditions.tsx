/**
 * TermsAndConditions.tsx — Terms & Conditions page including MITC.
 *
 * SRP: Renders static legal content. Uses shared PageLayout for consistency.
 *
 * Route: /terms (registered in src/App.tsx)
 *
 * Linked from:
 *   - src/pages/OTPVerification.tsx → "Terms & Conditions" link in lender consent
 */
import PageLayout from "@/components/shared/PageLayout";

/** Individual terms section for consistent styling */
const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-2">
    <h2 className="text-base font-semibold text-foreground">{title}</h2>
    {children}
  </section>
);

const TermsAndConditions = () => (
  <PageLayout>
    <h1 className="text-2xl font-bold text-foreground mb-6">Terms & Conditions</h1>

    <div className="space-y-5 text-sm text-muted-foreground leading-relaxed">
      <p className="text-foreground font-medium">Last updated: 1 March 2026</p>

      <Section title="1. Acceptance of Terms">
        <p>By accessing or using CreditSathi ("the App"), you agree to be bound by these Terms & Conditions. If you do not agree, please do not use the App.</p>
      </Section>

      <Section title="2. Eligibility">
        <p>You must be at least 18 years of age and a resident of India with a valid PAN card to use our services. By registering, you represent that you meet these requirements.</p>
      </Section>

      <Section title="3. Services">
        <p>CreditSathi provides:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Credit score monitoring and weekly refresh</li>
          <li>Detailed credit report analysis</li>
          <li>Personalized credit improvement recommendations</li>
          <li>Loan and credit card offer matching from partner lenders</li>
          <li>EMI and bill payment tracking</li>
        </ul>
      </Section>

      <Section title="4. Subscription & Payments">
        <p>Access to premium features requires a subscription of ₹99/month. Subscriptions auto-renew unless cancelled. Refunds are available within 7 days of purchase if no credit report has been fetched.</p>
      </Section>

      <Section title="5. User Responsibilities">
        <ul className="list-disc pl-5 space-y-1">
          <li>Provide accurate and truthful personal information</li>
          <li>Keep your account credentials secure</li>
          <li>Not use the service for any unlawful purpose</li>
          <li>Not attempt to access other users' data</li>
        </ul>
      </Section>

      <Section title="6. Credit Bureau Data">
        <p>Credit scores and reports are sourced from authorized credit bureaus. CreditSathi does not guarantee the accuracy of bureau data. Discrepancies should be raised directly with the respective bureau.</p>
      </Section>

      <Section title="7. Loan Offers (MITC)">
        <p>Loan offers displayed are from partner lenders and are subject to their terms. Key information:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Interest Rates:</strong> Vary by lender, typically 10.5%–24% p.a. (reducing balance)</li>
          <li><strong>Processing Fees:</strong> 1%–3% of loan amount (varies by lender)</li>
          <li><strong>Prepayment Charges:</strong> As per individual lender policy (typically 2%–5% of outstanding)</li>
          <li><strong>Late Payment Penalty:</strong> ₹500–₹1,000 or 2%–3% of EMI, whichever is higher</li>
          <li><strong>Tenure:</strong> 12–60 months for personal loans; up to 30 years for home loans</li>
        </ul>
        <p>CreditSathi acts as a facilitator and is not a lender. Final loan terms are determined by the lending partner after their independent assessment.</p>
      </Section>

      <Section title="8. Limitation of Liability">
        <p>CreditSathi shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability shall not exceed the subscription amount paid in the preceding 12 months.</p>
      </Section>

      <Section title="9. Governing Law">
        <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Bengaluru, Karnataka.</p>
      </Section>

      <Section title="10. Contact">
        <p>For queries, reach us at <span className="text-primary font-medium">support@creditsathi.in</span> or call <span className="text-primary font-medium">1800-XXX-XXXX</span> (toll-free).</p>
      </Section>
    </div>

    <div className="h-12" />
  </PageLayout>
);

export default TermsAndConditions;
