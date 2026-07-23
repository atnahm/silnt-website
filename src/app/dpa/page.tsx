import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Legal Notice | SILNT",
  description: "Legal notice covering intellectual property, trademarks, copyright, and disclaimers for the SILNT website.",
};

const META = {
  version: "1.0",
  effectiveDate: "July 2026",
  lastUpdated: "July 2026",
};

const INTRO = `This Website is owned and operated under the SILNT brand.

The information published on this Website is intended for general informational purposes regarding SILNT, its research, products under development, and related activities.`;

const SECTIONS = [
  {
    title: "Intellectual Property",
    content: `Unless otherwise stated, all content published on this Website, including but not limited to:

— Text
— Branding
— Logos
— Visual Design
— Graphics
— Documentation
— Research Material
— Software Concepts
— Product Descriptions

is protected by applicable intellectual property laws.

No material may be copied, reproduced, modified, distributed, or used for commercial purposes without prior written permission.`,
  },
  {
    title: "Trademarks",
    content: `"SILNT", the SILNT logo, PersonaForge, and other associated names or marks may represent trademarks, pending trademarks, or proprietary branding belonging to Silent InfraSoft or its future legal entity.

Unauthorized use of these names or marks is prohibited.`,
  },
  {
    title: "Copyright",
    content: `Unless otherwise indicated,\n\n© ${new Date().getFullYear()} Silent InfraSoft.\n\nAll rights reserved.`,
  },
  {
    title: "No Professional Advice",
    content: `Information provided on this Website should not be interpreted as legal, financial, engineering, security, or professional advice.

Visitors should independently evaluate any information before relying upon it.`,
  },
  {
    title: "External Links",
    content: `This Website may reference third-party websites.

SILNT is not responsible for the content, availability, or privacy practices of external websites.`,
  },
  {
    title: "Future Products",
    content: `Descriptions of products, services, features, and technologies may relate to products currently under development.

Nothing on this Website should be interpreted as a commitment to deliver specific functionality or release schedules.`,
  },
  {
    title: "Contact",
    content: `For legal inquiries:\n\ncontact@silnt.in`,
  },
];

export default function DpaPage() {
  return (
    <>
      <Header />
      <main className="flex-grow flex flex-col relative min-h-screen pt-40 pb-24 px-margin-mobile md:px-margin-desktop bg-black">
        <div className="relative max-w-3xl mx-auto w-full flex flex-col z-10">

          <p className="font-label-sm text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-white/25 mb-5">
            Legal
          </p>
          <h1 className="font-display-lg text-[36px] md:text-[52px] font-medium tracking-tight text-white mb-4 leading-tight">
            Legal Notice
          </h1>
          <div className="flex flex-wrap gap-6 mb-12 mt-2">
            <span className="font-label-sm text-[11px] text-white/25 uppercase tracking-[0.15em]">Version {META.version}</span>
            <span className="font-label-sm text-[11px] text-white/25 uppercase tracking-[0.15em]">Effective {META.effectiveDate}</span>
            <span className="font-label-sm text-[11px] text-white/25 uppercase tracking-[0.15em]">Updated {META.lastUpdated}</span>
          </div>

          {/* Intro block */}
          <div className="border-t border-white/[0.06] pt-8 mb-12">
            <p className="font-body-md text-[15px] text-white/40 leading-loose whitespace-pre-line">
              {INTRO}
            </p>
          </div>

          <div className="flex flex-col gap-12">
            {SECTIONS.map((section, i) => (
              <div key={i} className="flex flex-col gap-4 border-t border-white/[0.06] pt-8">
                <h2 className="font-display-lg text-[18px] md:text-[20px] text-white/80 tracking-tight">
                  {section.title}
                </h2>
                <p className="font-body-md text-[15px] text-white/50 leading-loose whitespace-pre-line">
                  {section.content}
                </p>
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
