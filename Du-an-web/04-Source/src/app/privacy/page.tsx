import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Mekong Sling (United Mekong) collects, uses and protects the information you send through mekongsling.com.",
  alternates: { canonical: "/privacy" },
};

const { company } = SITE;
const UPDATED = "18 November 2026";

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: "Who we are",
    body: (
      <p>
        This website, mekongsling.com, is operated by {company.name} ({company.addressInline}).
        In this policy, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean {company.name}. We sell lifting
        and rigging equipment to businesses and provide related services.
      </p>
    ),
  },
  {
    title: "What we collect",
    body: (
      <>
        <p>
          We only collect what you choose to send us through the Request for Quotation (RFQ)
          form on the <Link href="/contact" className="underline hover:text-teal-dark">Contact</Link> page:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>your name, company, email address and (optionally) phone number and industry;</li>
          <li>your requirements and the products you add to your quote list.</li>
        </ul>
        <p>
          We do <strong>not</strong> ask for passwords, bank or card details, or any identity
          documents, and we never will. If you receive a message claiming to be from us that
          asks for this information, please do not reply and let us know at{" "}
          <a href={`mailto:${company.email}`} className="underline hover:text-teal-dark">{company.email}</a>.
        </p>
      </>
    ),
  },
  {
    title: "How we use it",
    body: (
      <ul className="list-disc pl-5 space-y-1">
        <li>to prepare and send you a quotation and follow up on your enquiry;</li>
        <li>to send you an automatic confirmation that we received your request;</li>
        <li>to keep a record of enquiries so our sales team can serve you consistently.</li>
      </ul>
    ),
  },
  {
    title: "Who processes it for us",
    body: (
      <>
        <p>We do not sell or rent your information. We use a small number of service providers:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Vercel</strong> — hosts this website (standard server logs such as IP address and browser type);</li>
          <li><strong>Resend</strong> — delivers the RFQ email to our sales team and your confirmation email;</li>
          <li><strong>Google</strong> — stores our enquiry records (Google Sheets) and provides the map on the Contact page.</li>
        </ul>
        <p>These providers may process data outside Vietnam, under their own security and privacy terms.</p>
      </>
    ),
  },
  {
    title: "Cookies and local storage",
    body: (
      <p>
        We do not use advertising or tracking cookies. Your quote list is kept in your own
        browser (local storage) so it is still there when you come back; you can clear it at any
        time from your browser settings. The embedded Google map may set its own cookies.
      </p>
    ),
  },
  {
    title: "How long we keep it",
    body: (
      <p>
        We keep enquiry records for as long as needed to handle your request and our ongoing
        business relationship, and as required by Vietnamese accounting and tax rules. You can
        ask us to delete them at any time.
      </p>
    ),
  },
  {
    title: "Your rights",
    body: (
      <p>
        Under applicable Vietnamese personal data protection law, you may ask to access,
        correct or delete your information, or withdraw your consent. Email{" "}
        <a href={`mailto:${company.email}`} className="underline hover:text-teal-dark">{company.email}</a>{" "}
        or call {company.phone} and we will respond promptly.
      </p>
    ),
  },
  {
    title: "Changes",
    body: <p>If we change this policy we will update this page and the date below.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <div className="pt-16">
      <section className="bg-navy py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-mono text-teal text-xs tracking-[0.4em] uppercase mb-5">Legal</p>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-white leading-tight">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-10">
          {SECTIONS.map(({ title, body }) => (
            <div key={title}>
              <h2 className="font-heading font-extrabold text-xl text-navy mb-3">{title}</h2>
              <div className="space-y-3 text-navy/70 leading-relaxed">{body}</div>
            </div>
          ))}
          <p className="font-mono text-xs text-navy/40 pt-6 border-t border-navy/10">
            Last updated: {UPDATED}
          </p>
        </div>
      </section>
    </div>
  );
}
