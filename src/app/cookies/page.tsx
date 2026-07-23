import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Cookie Policy | SILNT",
  description: "How the SILNT website uses cookies and similar technologies.",
};

const META = {
  version: "1.0",
  effectiveDate: "July 2026",
  lastUpdated: "July 2026",
};

const SECTIONS = [
  {
    number: "1",
    title: "What Are Cookies?",
    content: `Cookies are small text files stored on your device by your web browser. They help websites function correctly, remember preferences, improve performance, and understand how visitors interact with a website.

Cookies do not generally identify you personally unless you voluntarily provide additional information.`,
  },
  {
    number: "2",
    title: "Cookies We Use",
    content: `At this stage, SILNT uses a minimal number of cookies.

Essential Cookies

These cookies are necessary for the operation and security of the Website. Examples include:

— Session management
— Security protections
— Basic Website functionality

Disabling these cookies may affect Website functionality.

Analytics Cookies

If analytics are enabled, cookies may be used to understand:

— Pages visited
— Navigation patterns
— Device types
— Browser types
— General Website performance

Analytics are used solely to improve the Website.`,
  },
  {
    number: "3",
    title: "Third-Party Cookies",
    content: `The Website may use trusted third-party analytics providers.

These providers may set their own cookies according to their respective privacy policies.

SILNT does not control third-party cookies.`,
  },
  {
    number: "4",
    title: "Managing Cookies",
    content: `Most browsers allow you to:

— View cookies
— Delete cookies
— Block cookies
— Configure cookie preferences

You may disable cookies through your browser settings at any time.`,
  },
  {
    number: "5",
    title: "Future Changes",
    content: `As SILNT introduces additional products or services, cookie usage may evolve.

Product-specific cookie information may be published where appropriate.`,
  },
  {
    number: "6",
    title: "Changes to This Policy",
    content: `SILNT may update this Cookie Policy periodically.

Updated versions become effective upon publication.`,
  },
  {
    number: "7",
    title: "Contact",
    content: `Questions regarding this Cookie Policy may be directed to:\n\nEmail: contact@silnt.in`,
  },
];

export default function CookiesPage() {
  return (
    <>
      <Header />
      <main className="flex-grow flex flex-col relative min-h-screen pt-40 pb-24 px-margin-mobile md:px-margin-desktop bg-black">
        <div className="relative max-w-3xl mx-auto w-full flex flex-col z-10">

          <p className="font-label-sm text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-white/25 mb-5">
            Legal
          </p>
          <h1 className="font-display-lg text-[36px] md:text-[52px] font-medium tracking-tight text-white mb-4 leading-tight">
            Cookie Policy
          </h1>
          <div className="flex flex-wrap gap-6 mb-16 mt-2">
            <span className="font-label-sm text-[11px] text-white/25 uppercase tracking-[0.15em]">Version {META.version}</span>
            <span className="font-label-sm text-[11px] text-white/25 uppercase tracking-[0.15em]">Effective {META.effectiveDate}</span>
            <span className="font-label-sm text-[11px] text-white/25 uppercase tracking-[0.15em]">Updated {META.lastUpdated}</span>
          </div>

          <p className="font-body-md text-[15px] text-white/40 leading-loose mb-12 border-t border-white/[0.06] pt-8">
            This Cookie Policy explains how the SILNT website uses cookies and similar technologies. This policy applies only to the SILNT website.
          </p>

          <div className="flex flex-col gap-12">
            {SECTIONS.map((section) => (
              <div key={section.number} className="flex flex-col gap-4 border-t border-white/[0.06] pt-8">
                <div className="flex items-baseline gap-4">
                  <span className="font-label-sm text-[10px] uppercase tracking-[0.2em] text-white/20 tabular-nums w-6 flex-shrink-0">
                    {section.number.padStart(2, "0")}
                  </span>
                  <h2 className="font-display-lg text-[18px] md:text-[20px] text-white/80 tracking-tight">
                    {section.title}
                  </h2>
                </div>
                <div className="ml-10">
                  <p className="font-body-md text-[15px] text-white/50 leading-loose whitespace-pre-line">
                    {section.content}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t border-white/[0.06]">
            <p className="font-label-sm text-[11px] text-white/20">
              © {new Date().getFullYear()} Silent InfraSoft. All rights reserved.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
