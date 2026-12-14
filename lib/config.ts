// ============================================================================
// NEXORA AI: single place to edit site details, pricing and payment links.
// ============================================================================

export const SITE = {
  name: "NEXORA AI",
  tagline: "Automate Operations. Accelerate Growth.",
  email: "cyclonechaudhary@gmail.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://your-project.vercel.app",
  markets: "United States, United Kingdom, UAE, Canada and Australia",
};

// ---------------------------------------------------------------------------
// PRICING + PAYMENT LINKS
// Paste your direct payment links (Stripe Payment Links, Lemon Squeezy, etc.)
// into ctaUrl (monthly plan) and setupUrl (one-time setup fee).
// Until you do, the buttons send visitors to the strategy call form.
// Set price / setupFee to null to show "Custom".
// ---------------------------------------------------------------------------
export type Plan = {
  name: string;
  price: number | null;      // USD per month, starting price
  setupFee: number | null;   // USD one-time, starting price
  ctaLabel: string;
  ctaUrl: string;            // e.g. "https://buy.stripe.com/xxxxxxxx"
  setupUrl?: string;         // optional separate link for the setup fee
  highlight?: boolean;
  features: string[];
};

export const PLANS: Plan[] = [
  { name: "Starter", price: 499, setupFee: 750, ctaLabel: "Get started", ctaUrl: "/book-call", setupUrl: "",
    features: ["One basic automation workflow", "Basic CRM integration", "Monthly reporting", "Standard support"] },
  { name: "Growth", price: 999, setupFee: 1500, ctaLabel: "Get started", ctaUrl: "/book-call", setupUrl: "",
    features: ["Multiple workflows", "Lead management automation", "Email automation", "CRM integration", "Performance reporting"] },
  { name: "Pro", price: 2499, setupFee: 3500, ctaLabel: "Get started", ctaUrl: "/book-call", setupUrl: "", highlight: true,
    features: ["Advanced AI workflows", "Customer support automation", "Sales pipeline automation", "Multiple integrations", "Priority support"] },
  { name: "Enterprise", price: null, setupFee: null, ctaLabel: "Talk to us", ctaUrl: "/book-call",
    features: ["Custom AI systems", "Advanced integrations", "Multiple departments", "Dedicated implementation", "Ongoing optimization"] },
];

export const PRICING_NOTE =
  "Starting prices. Final scope, usage limits and third-party costs (AI model usage, automation platforms, CRM seats) are confirmed in your audit. Nothing here promises unlimited usage or specific outcomes.";

// Client portal: optional links shown after login
export const PORTAL = {
  billingUrl: "", // e.g. your Stripe customer portal link. Leave "" to hide.
  statusText: "Your project updates will appear here and be shared by email.",
};

export const NAV = [
  { href: "/", label: "Home" }, { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" }, { href: "/solutions", label: "Solutions" },
  { href: "/case-studies", label: "Case Studies" }, { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" }, { href: "/contact", label: "Contact" },
  { href: "/portal", label: "Client Portal" },
];

export const SERVICES = [
  { slug: "support", title: "AI Customer Support", desc: "Answer routine questions instantly, route tickets, and hand off to your team when a person is needed.", features: ["AI website chatbot", "Customer query handling", "FAQ automation", "Support ticket routing", "Human escalation"] },
  { slug: "leads", title: "AI Lead Generation", desc: "Capture, qualify and follow up with every enquiry so sales time goes to the best-fit prospects.", features: ["Lead capture", "Lead qualification", "Automated follow-ups", "CRM integration", "Sales notifications"] },
  { slug: "booking", title: "AI Appointment Automation", desc: "Let prospects and clients book, confirm and reschedule without back-and-forth emails.", features: ["Calendar integration", "Appointment booking", "Confirmation messages", "Automated reminders", "Rescheduling"] },
  { slug: "workflow", title: "Business Workflow Automation", desc: "Connect your tools and remove repetitive manual work between them.", features: ["Application integrations", "Data synchronization", "Document processing", "Internal notifications", "Repetitive task automation"] },
  { slug: "marketing", title: "AI Marketing Automation", desc: "Run consistent nurturing and campaigns with clean segmentation and reporting.", features: ["Email sequences", "Lead nurturing", "Campaign automation", "Customer segmentation", "Marketing reporting"] },
  { slug: "bi", title: "AI Business Intelligence", desc: "See the numbers that run your business without assembling reports by hand.", features: ["KPI dashboards", "Automated reporting", "Revenue tracking", "Performance insights"] },
];

export const INDUSTRIES = [
  { name: "Real estate", text: "Enquiry qualification, viewing bookings, listing follow-ups." },
  { name: "Marketing agencies", text: "Client reporting, lead routing, campaign ops." },
  { name: "E-commerce", text: "Order support, returns triage, customer segmentation." },
  { name: "Healthcare administration", text: "Non-clinical only: scheduling, reminders, intake paperwork, billing queries." },
  { name: "Consulting firms", text: "Proposal requests, discovery scheduling, status reporting." },
  { name: "Professional services", text: "Client onboarding, document handling, invoicing reminders." },
  { name: "Small and medium businesses", text: "Start with one workflow and expand as it proves value." },
];

export const WORKFLOWS = [
  { name: "Lead Generation", steps: ["Website Visitor", "Lead Form", "AI Qualification", "CRM", "Automated Follow-up", "Sales Team Notification"], value: "Every enquiry is scored and answered within minutes, so your team spends time on prospects most likely to buy instead of sorting a shared inbox." },
  { name: "Customer Support", steps: ["Customer Question", "AI Chatbot", "Knowledge Base", "Answer Generation", "Resolution or Human Escalation"], value: "Routine questions are resolved on the spot from your own knowledge base, and anything uncertain goes to a person with the full conversation attached." },
  { name: "Appointment Booking", steps: ["New Lead", "AI Assistant", "Calendar Availability", "Booking Confirmation", "Reminder", "CRM Update"], value: "Fewer scheduling emails and fewer no-shows, with the CRM always reflecting what was actually booked." },
];

export const CASES = [
  { title: "Real estate enquiries", problem: "Slow replies to portal enquiries", workflow: "Instant qualification, viewing booking, CRM update", measure: "Response time, viewings booked" },
  { title: "E-commerce support", problem: "Repeated order-status questions", workflow: "Chatbot on your knowledge base with human escalation", measure: "Tickets handled by AI, escalation rate" },
  { title: "Consulting reporting", problem: "Weekly reports built by hand", workflow: "Automated KPI pull and summary", measure: "Hours saved, report accuracy" },
];

export const FUNNEL = ["Landing page", "Free audit", "Qualification form", "Discovery call", "Proposal", "Payment", "Client onboarding"];
export const COUNTRIES = ["United States", "United Kingdom", "United Arab Emirates", "Canada", "Australia", "Other"];
export const BUDGETS = ["Under $1,000", "$1,000 to $2,500", "$2,500 or more", "Not sure yet"];
