import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | SILNT",
  description: "How SILNT collects, uses, and protects information on this website.",
};

const META = {
  version: "1.0",
  effectiveDate: "July 2026",
  lastUpdated: "July 2026",
};

const SECTIONS = [
  {
    number: "1",
    title: "Introduction",
    content: `SILNT respects your privacy and is committed to protecting any personal information you choose to share through this Website.

This Privacy Policy explains what information is collected through the SILNT website, how it is used, and the choices available to you.

This Privacy Policy applies only to the SILNT Website.`,
  },
  {
    number: "2",
    title: "Information We Collect",
    content: `Information You Provide

When you contact SILNT through the Website, we may collect information including:

— Name
— Email address
— Organization (if provided)
— Message content
— Any additional information you voluntarily submit

Automatically Collected Information

The Website may collect limited technical information including:

— Browser type
— Device information
— Operating system
— Pages visited
— Date and time of visits
— Referring website
— IP address (where applicable)

This information is collected primarily for security, website operation, and analytics.`,
  },
  {
    number: "3",
    title: "How We Use Information",
    content: `Information collected through the Website may be used to:

— Respond to inquiries
— Improve the Website
— Maintain Website security
— Understand Website usage
— Communicate with individuals who contact SILNT

SILNT does not sell personal information.`,
  },
  {
    number: "4",
    title: "Cookies",
    content: `The Website may use cookies or similar technologies to improve functionality and understand general Website usage.

Where analytics services are enabled, cookies may also be used to collect anonymous usage information.

You may manage or disable cookies through your browser settings.`,
  },
  {
    number: "5",
    title: "Analytics",
    content: `SILNT may use privacy-conscious analytics tools to understand how visitors interact with the Website.

Analytics information is used solely to improve the Website and user experience.`,
  },
  {
    number: "6",
    title: "Data Sharing",
    content: `SILNT does not sell or rent personal information.

Information may be shared only when:

— Required by law.
— Necessary to protect legal rights.
— Required for trusted service providers supporting Website operation.`,
  },
  {
    number: "7",
    title: "Data Retention",
    content: `Personal information is retained only for as long as reasonably necessary to:

— Respond to inquiries.
— Maintain communication records.
— Meet legal obligations.
— Improve Website operations.

Information that is no longer required will be securely deleted or anonymized where appropriate.`,
  },
  {
    number: "8",
    title: "Data Security",
    content: `SILNT takes reasonable technical and organizational measures to protect information against unauthorized access, disclosure, alteration, or destruction.

No Internet transmission or electronic storage system can be guaranteed to be completely secure.`,
  },
  {
    number: "9",
    title: "Children's Privacy",
    content: `The Website is not directed toward children.

Users should comply with the minimum age requirements applicable within their jurisdiction.

If SILNT becomes aware that personal information has been collected in violation of applicable law, appropriate steps will be taken to remove such information.`,
  },
  {
    number: "10",
    title: "Your Rights",
    content: `Depending on your jurisdiction, you may have the right to:

— Request access to your information.
— Request correction of inaccurate information.
— Request deletion of your information.
— Object to certain processing activities.
— Withdraw consent where applicable.

Requests may be submitted using the contact information below.`,
  },
  {
    number: "11",
    title: "Future Products and Services",
    content: `This Privacy Policy applies only to the SILNT Website.

As SILNT introduces products, platforms, or online services, additional privacy notices or product-specific privacy policies may be published to describe how information is collected and processed within those services.`,
  },
  {
    number: "12",
    title: "Changes to This Policy",
    content: `SILNT may update this Privacy Policy from time to time.

Any revisions become effective upon publication on the Website.`,
  },
  {
    number: "13",
    title: "Contact",
    content: `Questions regarding this Privacy Policy may be directed to:\n\nEmail: contact@silnt.in`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="flex-grow flex flex-col relative min-h-screen pt-40 pb-24 px-margin-mobile md:px-margin-desktop bg-black">
        <div className="relative max-w-3xl mx-auto w-full flex flex-col z-10">

          <p className="font-label-sm text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-white/25 mb-5">
            Legal
          </p>
          <h1 className="font-display-lg text-[36px] md:text-[52px] font-medium tracking-tight text-white mb-4 leading-tight">
            Privacy Policy
          </h1>
          <div className="flex flex-wrap gap-6 mb-16 mt-2">
            <span className="font-label-sm text-[11px] text-white/25 uppercase tracking-[0.15em]">Version {META.version}</span>
            <span className="font-label-sm text-[11px] text-white/25 uppercase tracking-[0.15em]">Effective {META.effectiveDate}</span>
            <span className="font-label-sm text-[11px] text-white/25 uppercase tracking-[0.15em]">Updated {META.lastUpdated}</span>
          </div>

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
