import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata = genMeta({
  title: "Privacy Policy",
  description: "Ganesh Motors Privacy Policy - How we collect, use, and protect your information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="prose prose-lg mx-auto max-w-4xl">
        <h1>Privacy Policy</h1>
        <p className="text-muted-foreground">Last updated: {new Date().toLocaleDateString()}</p>

        <h2>1. Information We Collect</h2>
        <p>
          We collect information that you provide directly to us, including when you create an
          account, submit an inquiry, or communicate with us. This may include your name, email
          address, phone number, and other contact information.
        </p>

        <h2>2. How We Use Your Information</h2>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Respond to your inquiries and provide customer service</li>
          <li>Send you updates about vehicles you've expressed interest in</li>
          <li>Improve our website and services</li>
          <li>Comply with legal obligations</li>
        </ul>

        <h2>3. Information Sharing</h2>
        <p>
          We do not sell, trade, or otherwise transfer your personally identifiable information to
          third parties without your consent, except as described in this privacy policy or as
          required by law.
        </p>

        <h2>4. Data Security</h2>
        <p>
          We implement appropriate technical and organizational security measures to protect your
          personal information against unauthorized access, alteration, disclosure, or destruction.
        </p>

        <h2>5. Your Rights</h2>
        <p>
          You have the right to access, correct, or delete your personal information. You may also
          object to or restrict certain processing of your data.
        </p>

        <h2>6. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us at
          privacy@ganeshmotors.com.
        </p>
      </div>
    </div>
  );
}
