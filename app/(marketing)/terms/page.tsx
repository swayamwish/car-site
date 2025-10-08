import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata = genMeta({
  title: "Terms of Service",
  description:
    "Ganesh Motors Terms of Service - Please read these terms carefully before using our services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="prose prose-lg mx-auto max-w-4xl">
        <h1>Terms of Service</h1>
        <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing and using this website, you accept and agree to be bound by the terms and
          provision of this agreement.
        </p>

        <h2>2. Use of Service</h2>
        <p>
          You agree to use our services only for lawful purposes and in accordance with these Terms
          of Service. You agree not to use our services:
        </p>
        <ul>
          <li>In any way that violates any applicable law or regulation</li>
          <li>To transmit any harmful or malicious code</li>
          <li>To impersonate or attempt to impersonate the company or another user</li>
        </ul>

        <h2>3. Vehicle Information</h2>
        <p>
          While we strive to provide accurate and up-to-date information about our vehicles, we do
          not warrant that product descriptions or other content is accurate, complete, reliable,
          current, or error-free.
        </p>

        <h2>4. Pricing</h2>
        <p>
          All prices are subject to change without notice. We reserve the right to refuse service to
          anyone for any reason at any time.
        </p>

        <h2>5. Limitation of Liability</h2>
        <p>
          In no event shall Ganesh Motors be liable for any indirect, incidental, special,
          consequential, or punitive damages arising out of your use of our services.
        </p>

        <h2>6. Changes to Terms</h2>
        <p>
          We reserve the right to modify these terms at any time. Please review these terms
          periodically for changes.
        </p>

        <h2>7. Contact Information</h2>
        <p>Questions about the Terms of Service should be sent to us at legal@ganeshmotors.com.</p>
      </div>
    </div>
  );
}
