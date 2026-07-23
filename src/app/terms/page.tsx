import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | SILNT",
  description: "Terms governing your access to and use of the SILNT website.",
};

// ─────────────────────────────────────────────────────────────────────────────
// ✏️  DATA — Edit document content here without touching layout
// ─────────────────────────────────────────────────────────────────────────────

const META = {
  version: "1.0",
  effectiveDate: "July 2026",
  lastUpdated: "July 2026",
};

const SECTIONS = [
  {
    number: "1",
    title: "Introduction",
    content: `Welcome to SILNT.

These Terms of Service ("Terms") govern your access to and use of the SILNT website ("Website"). By accessing or using this Website, you agree to comply with these Terms. If you do not agree with these Terms, please discontinue your use of the Website.

These Terms apply only to the SILNT website and do not govern any future software products, platforms, or services that may be introduced by SILNT.`,
  },
  {
    number: "2",
    title: "About SILNT",
    content: `SILNT is a technology brand focused on designing and developing software infrastructure and digital products.

The Website is intended to provide information about SILNT, its vision, products under development, research, and methods of contacting the team.`,
  },
  {
    number: "3",
    title: "Website Use",
    content: `You may use this Website only for lawful purposes.

You agree not to:

— Violate any applicable laws or regulations.
— Attempt unauthorized access to the Website or its infrastructure.
— Interfere with the operation or security of the Website.
— Copy or redistribute Website content without permission.
— Use the Website in a manner that may harm SILNT or other visitors.`,
  },
  {
    number: "4",
    title: "Intellectual Property",
    content: `Unless otherwise stated, all content published on this Website, including but not limited to text, graphics, branding, logos, designs, documentation, and visual assets, is the intellectual property of SILNT and is protected under applicable intellectual property laws.

No part of the Website may be reproduced, modified, distributed, or commercially used without prior written permission.`,
  },
  {
    number: "5",
    title: "Third-Party Services",
    content: `The Website may contain links to third-party websites or services.

SILNT is not responsible for the availability, content, privacy practices, or policies of external websites.

Accessing third-party websites is entirely at your own discretion.`,
  },
  {
    number: "6",
    title: "Disclaimer",
    content: `The Website is provided for informational purposes only.

Information published on the Website may change without notice.

Although SILNT aims to maintain accurate and current information, no warranty is made regarding the completeness, reliability, or accuracy of the Website's content.`,
  },
  {
    number: "7",
    title: "Limitation of Liability",
    content: `To the maximum extent permitted by applicable law, SILNT shall not be liable for any direct, indirect, incidental, consequential, or special damages arising from the use of, or inability to use, the Website.`,
  },
  {
    number: "8",
    title: "Future Products and Services",
    content: `SILNT may introduce software products, platforms, or online services in the future.

Such products may be governed by separate Terms of Service, Privacy Policies, Data Processing Agreements, and product-specific legal documentation.

These Terms apply only to the SILNT Website.`,
  },
  {
    number: "9",
    title: "Changes to These Terms",
    content: `SILNT reserves the right to update these Terms at any time.

Any revisions become effective upon publication on this Website.

Continued use of the Website after updates constitutes acceptance of the revised Terms.`,
  },
  {
    number: "10",
    title: "Governing Law",
    content: `These Terms shall be governed by and interpreted in accordance with the laws of the Republic of India.

Any disputes arising from these Terms shall be subject to the jurisdiction of the appropriate courts within India.`,
  },
  {
    number: "11",
    title: "Contact",
    content: `Questions regarding these Terms may be directed to:\n\nEmail: contact@silnt.in`,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="flex-grow flex flex-col relative min-h-screen pt-40 pb-24 px-margin-mobile md:px-margin-desktop bg-black">
        <div className="relative max-w-3xl mx-auto w-full flex flex-col z-10">

          {/* Header */}
          <p className="font-label-sm text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-white/25 mb-5">
            Legal
          </p>
          <h1 className="font-display-lg text-[36px] md:text-[52px] font-medium tracking-tight text-white mb-4 leading-tight">
            Terms of Service
          </h1>
          <div className="flex flex-wrap gap-6 mb-16 mt-2">
            <span className="font-label-sm text-[11px] text-white/25 uppercase tracking-[0.15em]">Version {META.version}</span>
            <span className="font-label-sm text-[11px] text-white/25 uppercase tracking-[0.15em]">Effective {META.effectiveDate}</span>
            <span className="font-label-sm text-[11px] text-white/25 uppercase tracking-[0.15em]">Updated {META.lastUpdated}</span>
          </div>

          {/* Sections */}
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

          {/* Footer note */}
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
