import type { Metadata } from "next";
import { SITE } from "@/lib/config";

export const metadata: Metadata = { title: "Privacy Policy", description: "How NEXORA AI collects, uses and protects personal data." };

const sections: [string, string[]][] = [
  ["Who we are", [`${SITE.name} is a B2B AI automation agency. For privacy questions or requests, contact ${SITE.email}.`]],
  ["What we collect", [
    "Enquiry forms (Free Automation Audit, Strategy Call, Contact): your name, work email, company, country, industry, areas of interest, optional message, and, for call requests, preferred date, time and budget range.",
    "Client portal: your email address and an encrypted password hash for sign-in.",
    "Technical data: standard server logs (such as IP address and browser type) created by our hosting provider for security and reliability.",
    "We do not ask for sensitive personal data. Please do not include health, financial account or other sensitive details in free-text fields.",
  ]],
  ["How we use it", [
    "To respond to your request, schedule calls and prepare proposals.",
    "To provide and secure the client portal and deliver services you have contracted.",
    "To keep our website secure and prevent spam or abuse.",
    "To send follow-up messages about your enquiry. We do not sell your data.",
  ]],
  ["Legal bases", ["Where laws such as the UK or EU GDPR apply, we rely on your consent (the box you tick on our forms), our legitimate interest in responding to business enquiries, and performance of a contract for clients."]],
  ["Who processes your data", [
    "Supabase (database and authentication), Vercel (website hosting), and the automation platform we use to route new leads to our team and CRM, such as Make.com or n8n, plus email services we use to reply to you.",
    "These providers process data on our behalf and may store it outside your country, including in the United States. We use contractual safeguards where required.",
  ]],
  ["Retention", ["We keep enquiry data for as long as needed to follow up and for a reasonable period afterwards, normally no more than 24 months from your last contact, unless you become a client or the law requires longer. Client records are kept for the duration of the contract and as required for accounting and legal obligations."]],
  ["Your rights", [
    "Depending on where you live (including the United Kingdom, EU, United Arab Emirates, Canada, Australia and California), you may have the right to access, correct, delete or export your data, to withdraw consent, and to object to or restrict certain processing.",
    `To exercise a right, email ${SITE.email}. You can also complain to your local data protection authority.`,
  ]],
  ["Security", ["We use encrypted connections, access controls and row-level database security. No system is perfectly secure, but we take reasonable steps to protect your data."]],
  ["Cookies and analytics", ["This website does not use advertising cookies. The client portal stores a sign-in session in your browser so you stay logged in. If we add analytics, we will update this policy."]],
  ["Changes", ["We may update this policy and will change the date below when we do."]],
];

export default function Privacy() {
  return (
    <section className="wrap hero max-w-3xl">
      <h1 className="mb-2 text-5xl">Privacy Policy</h1>
      <p className="mb-8 text-brand-muted">Last updated: December 14, 2026</p>
      {sections.map(([h, ps]) => (
        <div key={h} className="mb-7">
          <h2 className="mb-2 text-2xl">{h}</h2>
          {ps.map((p) => <p key={p} className="mb-2 text-brand-muted">{p}</p>)}
        </div>
      ))}
    </section>
  );
}
