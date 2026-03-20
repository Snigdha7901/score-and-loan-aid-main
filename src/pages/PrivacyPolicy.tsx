/**
 * PrivacyPolicy.tsx — Full privacy policy page.
 *
 * SRP: Renders static legal content. Uses shared PageLayout for consistency.
 *
 * Route: /privacy-policy (registered in src/App.tsx)
 *
 * Linked from:
 *   - src/pages/OTPVerification.tsx → "Privacy Policy" link in bureau consent
 */
import PageLayout from "@/components/shared/PageLayout";

/** Individual policy section for consistent styling */
const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="space-y-2">
    <h2 className="text-base font-semibold text-foreground">{title}</h2>
    {children}
  </section>
);

const PrivacyPolicy = () => (
  <PageLayout>
    <h1 className="text-2xl font-bold text-foreground mb-6">Privacy Policy</h1>

    <div className="space-y-5 text-sm text-muted-foreground leading-relaxed">
      <p className="text-foreground font-medium">Last updated: 1 March 2026</p>

      <Section title="1. Information We Collect">
        <p>We collect personal information you provide directly, including your full name, PAN number, date of birth, mobile number, and email address. We also collect your credit bureau report data from authorized credit bureaus (TransUnion CIBIL, Experian, Equifax, CRIF High Mark) with your explicit consent.</p>
      </Section>

      <Section title="2. How We Use Your Information">
        <p>Your information is used to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Fetch and display your credit report and credit score</li>
          <li>Provide personalized credit improvement recommendations</li>
          <li>Match you with relevant loan and credit card offers from partner lenders</li>
          <li>Send transactional updates about your credit score changes</li>
          <li>Improve our services and user experience</li>
        </ul>
      </Section>

      <Section title="3. Data Storage & Security">
        <p>Your data is encrypted using AES-256 encryption at rest and TLS 1.3 in transit. We store your data on secure servers within India, in compliance with applicable data protection laws. Access to personal data is restricted to authorized personnel only.</p>
      </Section>

      <Section title="4. Data Sharing">
        <p>We share your data only with:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Credit bureaus (to fetch your report, with your consent)</li>
          <li>Partner lenders and financial institutions (for loan/credit card offers, with your consent)</li>
          <li>Service providers who assist in operating our platform (under strict confidentiality agreements)</li>
        </ul>
        <p>We do not sell your personal data to any third party.</p>
      </Section>

      <Section title="5. Your Rights">
        <p>You have the right to access, correct, or delete your personal data at any time. You may withdraw consent for data processing by contacting us at <span className="text-primary font-medium">privacy@creditsathi.in</span>. Upon withdrawal, we will cease processing your data within 30 days.</p>
      </Section>

      <Section title="6. Data Retention">
        <p>We retain your personal data for as long as your account is active or as needed to provide services. Credit report data is refreshed weekly and older snapshots are retained for up to 12 months to show score trends.</p>
      </Section>

      <Section title="7. Cookies & Analytics">
        <p>We use essential cookies for app functionality and analytics cookies to understand usage patterns. You can manage cookie preferences through your browser settings.</p>
      </Section>

      <Section title="8. Contact Us">
        <p>For any privacy-related queries, contact our Data Protection Officer at <span className="text-primary font-medium">privacy@creditsathi.in</span> or write to us at CreditSathi Technologies Pvt. Ltd., Bengaluru, Karnataka, India.</p>
      </Section>
    </div>

    <div className="h-12" />
  </PageLayout>
);

export default PrivacyPolicy;
