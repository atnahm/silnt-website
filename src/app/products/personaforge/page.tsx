import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// ─────────────────────────────────────────────────────────────────────────────
// Page Metadata
// ─────────────────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: "PersonaForge — The Future of Software Evaluation | SILNT",
  description:
    "PersonaForge is building the infrastructure that allows engineering teams to understand software before the world does.",
};

// ─────────────────────────────────────────────────────────────────────────────
// ✏️  DATA — Edit these objects to update page content without touching layout
// ─────────────────────────────────────────────────────────────────────────────

const HERO = {
  eyebrow: "SILNT Product",
  productName: "PersonaForge",
  tagline: "The Future of Software Evaluation.",
  body: "Modern software is no longer deterministic. APIs evolve, distributed systems scale unpredictably, browsers behave differently across environments, and AI systems introduce entirely new dimensions of uncertainty.",
  bodySecondary:
    "PersonaForge is building the infrastructure that allows engineering teams to understand software before the world does.",
  ctaPrimary: { label: "Read the Whitepaper", href: "/coming-soon" },
  ctaSecondary: { label: "Request Early Access", href: "/inquire" },
};

const NEW_ERA = {
  eyebrow: "A New Era of Software",
  intro: "For decades, software quality has been measured by isolated tests.",
  testTypes: [
    "Unit tests.",
    "Integration tests.",
    "Performance tests.",
    "Browser tests.",
  ],
  bridgeParagraph: "Each solves a small part of a much larger problem.",
  mainParagraph:
    "Today's software behaves more like an ecosystem than a collection of functions. Modern applications interact with cloud infrastructure, third-party services, autonomous agents and millions of users simultaneously.",
  oldQuestion: "Does the test pass?",
  newQuestion: "How will the system behave?",
  closing: "PersonaForge exists to answer that question.",
};

const BEYOND_TESTING = {
  eyebrow: "Beyond Testing",
  contrast: {
    left: "Testing verifies individual components.",
    right: "Evaluation understands entire systems.",
  },
  body: "PersonaForge brings planning, orchestration, execution and analysis into a single intelligent workflow—transforming fragmented testing into a continuous process of understanding software behaviour.",
  closing:
    "Evaluation becomes an engineering discipline rather than a collection of disconnected tools.",
};

const ONE_PLATFORM = {
  eyebrow: "One Platform",
  intro:
    "Instead of replacing the tools developers already trust, PersonaForge connects them into a unified evaluation platform.",
  subIntro: "Everything becomes part of one execution model.",
  capabilities: [
    "API Evaluation",
    "Browser Automation",
    "Performance & Load Testing",
    "AI System Evaluation",
    "Unified Reporting",
    "Intelligent Orchestration",
  ],
  closing: ["One workflow.", "One platform.", "One source of truth."],
};

const INTELLIGENT_SYSTEMS = {
  eyebrow: "Built for Intelligent Systems",
  paragraphs: [
    "Software is changing.",
    "Applications increasingly make decisions instead of simply executing instructions.",
    "As AI becomes part of every product, engineering teams require infrastructure capable of evaluating reasoning, behaviour and decision quality—not just functionality.",
    "PersonaForge extends software evaluation into the age of intelligent systems.",
  ],
};

const HOW_IT_THINKS = {
  eyebrow: "How PersonaForge Thinks",
  intro: "Every evaluation follows the same philosophy.",
  steps: [
    "Understand the objective.",
    "Plan the evaluation.",
    "Coordinate the appropriate tools.",
    "Execute across environments.",
    "Observe behaviour.",
    "Transform results into understanding.",
  ],
};

const ENGINEERING = {
  eyebrow: "Engineering Over Automation",
  paragraphs: [
    "Automation alone is not enough.",
    "Modern engineering teams don't need another dashboard.",
    "They need systems that reduce operational complexity without hiding technical depth.",
    "PersonaForge is designed to become part of existing engineering workflows rather than replacing them.",
    "The platform augments engineering decisions instead of making them.",
  ],
};

const PRINCIPLES = [
  {
    name: "Unified",
    description:
      "Evaluation should exist in one place, regardless of how many tools are involved.",
  },
  {
    name: "Observable",
    description:
      "Every execution should leave behind complete operational context.",
  },
  {
    name: "Intelligent",
    description:
      "The platform should help engineers decide what to evaluate—not simply execute instructions.",
  },
  {
    name: "Extensible",
    description:
      "Evaluation infrastructure should evolve alongside modern software ecosystems.",
  },
  {
    name: "Transparent",
    description:
      "Understanding why a result occurred is as important as the result itself.",
  },
];

const THE_PLATFORM = {
  eyebrow: "The Platform",
  body: "PersonaForge combines intelligent orchestration with existing testing technologies to create a unified evaluation platform for modern software.",
  bodySecondary:
    "Rather than introducing another isolated tool, it becomes the coordination layer between engineering intent and execution.",
};

const LOOKING_FORWARD = {
  eyebrow: "Looking Forward",
  paragraphs: [
    "Software systems are becoming increasingly autonomous.",
    "Evaluation infrastructure must evolve with them.",
    "PersonaForge is being built to become the foundation on which future software confidence is established.",
  ],
};

const FINAL_STATEMENT =
  "Understand software before the world experiences it.";

// ─────────────────────────────────────────────────────────────────────────────
// Reusable layout sub-components
// ─────────────────────────────────────────────────────────────────────────────

function SectionEyebrow({ text }: { text: string }) {
  return (
    <p className="font-label-sm text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 md:mb-6">
      {text}
    </p>
  );
}

function Divider() {
  return <div className="w-full border-t border-white/[0.06]" />;
}

// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────

export default function PersonaForgePage() {
  return (
    <>
      <Header />
      <main className="flex-grow flex flex-col relative bg-black">

        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section className="relative min-h-screen flex flex-col items-center justify-center w-full px-margin-mobile md:px-margin-desktop pt-40 pb-24 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-[40%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.04] to-transparent pointer-events-none" />

          <div className="relative max-w-4xl mx-auto text-center flex flex-col items-center gap-6 md:gap-8">
            <SectionEyebrow text={HERO.eyebrow} />

            <h1 className="font-display-lg text-[48px] md:text-[80px] leading-none tracking-tight text-white">
              {HERO.productName}
            </h1>
            <p className="font-display-lg text-[20px] md:text-[32px] text-white/40 leading-tight tracking-tight -mt-2">
              {HERO.tagline}
            </p>

            <div className="w-12 h-px bg-white/20 my-2" />

            <p className="font-body-lg text-[16px] md:text-[20px] text-white/55 max-w-2xl leading-relaxed">
              {HERO.body}
            </p>
            <p className="font-body-lg text-[16px] md:text-[20px] text-white/75 max-w-2xl leading-relaxed">
              {HERO.bodySecondary}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Link
                href={HERO.ctaPrimary.href}
                className="inline-flex items-center justify-center font-label-sm text-[11px] md:text-[12px] uppercase tracking-[0.15em] text-white bg-white/[0.06] border border-white/20 backdrop-blur-sm px-8 py-4 hover:bg-white/10 hover:border-white/40 transition-all duration-300"
              >
                {HERO.ctaPrimary.label}
              </Link>
              <Link
                href={HERO.ctaSecondary.href}
                className="inline-flex items-center justify-center font-label-sm text-[11px] md:text-[12px] uppercase tracking-[0.15em] text-white/50 border border-white/10 px-8 py-4 hover:text-white hover:border-white/30 transition-all duration-300"
              >
                {HERO.ctaSecondary.label}
              </Link>
            </div>
          </div>
        </section>

        <Divider />

        {/* ── A NEW ERA OF SOFTWARE ────────────────────────────────────────── */}
        <section className="relative w-full px-margin-mobile md:px-margin-desktop py-24 md:py-[120px]">
          <div className="max-w-container-max mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-start">
            <div>
              <SectionEyebrow text={NEW_ERA.eyebrow} />
              <h2 className="font-display-lg text-[28px] md:text-[40px] leading-tight tracking-tight text-white mb-8">
                {NEW_ERA.intro}
              </h2>
              <ul className="flex flex-col gap-2 mb-8">
                {NEW_ERA.testTypes.map((t) => (
                  <li key={t} className="font-body-lg text-[16px] md:text-[18px] text-white/40 leading-relaxed">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="font-body-lg text-[16px] md:text-[18px] text-white/55 leading-relaxed italic">
                {NEW_ERA.bridgeParagraph}
              </p>
            </div>

            <div className="flex flex-col gap-8 md:pt-12">
              <p className="font-body-lg text-[16px] md:text-[18px] text-white/55 leading-relaxed">
                {NEW_ERA.mainParagraph}
              </p>
              <div className="border-l border-white/10 pl-6 flex flex-col gap-4">
                <p className="font-body-lg text-[15px] text-white/30 leading-relaxed line-through decoration-white/20">
                  &ldquo;{NEW_ERA.oldQuestion}&rdquo;
                </p>
                <p className="font-display-lg text-[20px] md:text-[24px] text-white leading-tight">
                  &ldquo;{NEW_ERA.newQuestion}&rdquo;
                </p>
              </div>
              <p className="font-body-lg text-[16px] md:text-[18px] text-white/70 leading-relaxed font-medium">
                {NEW_ERA.closing}
              </p>
            </div>
          </div>
        </section>

        <Divider />

        {/* ── BEYOND TESTING ───────────────────────────────────────────────── */}
        <section className="relative w-full px-margin-mobile md:px-margin-desktop py-24 md:py-[120px]">
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
          <div className="relative max-w-container-max mx-auto flex flex-col items-center text-center gap-10">
            <SectionEyebrow text={BEYOND_TESTING.eyebrow} />

            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-10">
              <p className="font-display-lg text-[22px] md:text-[30px] text-white/30 tracking-tight line-through decoration-white/20">
                {BEYOND_TESTING.contrast.left}
              </p>
              <div className="hidden md:block w-px h-10 bg-white/10" />
              <p className="font-display-lg text-[22px] md:text-[30px] text-white tracking-tight">
                {BEYOND_TESTING.contrast.right}
              </p>
            </div>

            <div className="w-12 h-px bg-white/20" />

            <p className="font-body-lg text-[17px] md:text-[20px] text-white/55 max-w-2xl leading-relaxed">
              {BEYOND_TESTING.body}
            </p>
            <p className="font-body-lg text-[16px] md:text-[18px] text-white/65 max-w-xl leading-relaxed italic">
              {BEYOND_TESTING.closing}
            </p>
          </div>
        </section>

        <Divider />

        {/* ── ONE PLATFORM ─────────────────────────────────────────────────── */}
        <section className="relative w-full px-margin-mobile md:px-margin-desktop py-24 md:py-[120px]">
          <div className="max-w-container-max mx-auto">
            <div className="flex flex-col items-start mb-12 md:mb-16 max-w-xl">
              <SectionEyebrow text={ONE_PLATFORM.eyebrow} />
              <h2 className="font-display-lg text-[28px] md:text-[40px] leading-tight tracking-tight text-white mb-4">
                {ONE_PLATFORM.intro}
              </h2>
              <p className="font-body-lg text-[16px] md:text-[18px] text-white/45 leading-relaxed">
                {ONE_PLATFORM.subIntro}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06]">
              {ONE_PLATFORM.capabilities.map((cap) => (
                <div key={cap} className="bg-black px-8 py-8 hover:bg-white/[0.03] transition-colors duration-300 group">
                  <div className="flex items-center gap-3">
                    <div className="w-1 h-1 rounded-full bg-white/30 group-hover:bg-white/70 transition-colors duration-300" />
                    <span className="font-label-sm text-[12px] md:text-[13px] uppercase tracking-[0.15em] text-white/50 group-hover:text-white/80 transition-colors duration-300">
                      {cap}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12">
              {ONE_PLATFORM.closing.map((line, i) => (
                <span
                  key={i}
                  className={`font-display-lg text-[18px] md:text-[22px] tracking-tight ${
                    i === ONE_PLATFORM.closing.length - 1 ? "text-white" : "text-white/30"
                  }`}
                >
                  {line}
                </span>
              ))}
            </div>
          </div>
        </section>

        <Divider />

        {/* ── BUILT FOR INTELLIGENT SYSTEMS ───────────────────────────────── */}
        <section className="relative w-full px-margin-mobile md:px-margin-desktop py-24 md:py-[120px]">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.015] to-transparent pointer-events-none" />
          <div className="relative max-w-container-max mx-auto grid md:grid-cols-[1fr_2fr] gap-12 md:gap-24 items-start">
            <div>
              <SectionEyebrow text={INTELLIGENT_SYSTEMS.eyebrow} />
            </div>
            <div className="flex flex-col gap-6">
              {INTELLIGENT_SYSTEMS.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={`font-body-lg leading-relaxed ${
                    i === 0
                      ? "font-display-lg text-[22px] md:text-[28px] text-white/80 tracking-tight"
                      : i === INTELLIGENT_SYSTEMS.paragraphs.length - 1
                      ? "text-[16px] md:text-[18px] text-white/70 font-medium"
                      : "text-[16px] md:text-[18px] text-white/50"
                  }`}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        <Divider />

        {/* ── HOW PERSONAFORGE THINKS ──────────────────────────────────────── */}
        <section className="relative w-full px-margin-mobile md:px-margin-desktop py-24 md:py-[120px]">
          <div className="max-w-container-max mx-auto flex flex-col items-center text-center">
            <SectionEyebrow text={HOW_IT_THINKS.eyebrow} />
            <p className="font-body-lg text-[16px] md:text-[18px] text-white/40 mb-12 md:mb-16 italic">
              {HOW_IT_THINKS.intro}
            </p>

            <div className="flex flex-col items-center gap-0 w-full max-w-sm">
              {HOW_IT_THINKS.steps.map((step, i) => (
                <div key={i} className="flex flex-col items-center w-full">
                  <div className="bg-white/[0.04] border border-white/[0.08] px-8 py-5 w-full text-center hover:bg-white/[0.07] hover:border-white/[0.15] transition-all duration-300">
                    <span className="font-label-sm text-[11px] uppercase tracking-[0.15em] text-white/60">
                      {step}
                    </span>
                  </div>
                  {i < HOW_IT_THINKS.steps.length - 1 && (
                    <div className="flex flex-col items-center py-1">
                      <div className="w-px h-3 bg-white/15" />
                      <span className="font-code text-white/25 text-[11px] leading-none">↓</span>
                      <div className="w-px h-3 bg-white/15" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <Divider />

        {/* ── ENGINEERING OVER AUTOMATION ─────────────────────────────────── */}
        <section className="relative w-full px-margin-mobile md:px-margin-desktop py-24 md:py-[120px]">
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
          <div className="relative max-w-container-max mx-auto grid md:grid-cols-[1fr_2fr] gap-12 md:gap-24 items-start">
            <div>
              <SectionEyebrow text={ENGINEERING.eyebrow} />
            </div>
            <div className="flex flex-col gap-6">
              {ENGINEERING.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={`font-body-lg leading-relaxed ${
                    i === 0
                      ? "font-display-lg text-[22px] md:text-[28px] text-white/80 tracking-tight"
                      : "text-[16px] md:text-[18px] text-white/50"
                  }`}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        <Divider />

        {/* ── PRINCIPLES ───────────────────────────────────────────────────── */}
        <section className="relative w-full px-margin-mobile md:px-margin-desktop py-24 md:py-[120px]">
          <div className="max-w-container-max mx-auto">
            <div className="flex flex-col items-start mb-12 md:mb-16">
              <SectionEyebrow text="Principles" />
              <h2 className="font-display-lg text-[28px] md:text-[40px] leading-tight tracking-tight text-white">
                What we believe.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06]">
              {PRINCIPLES.map((principle) => (
                <div
                  key={principle.name}
                  className="bg-black p-8 md:p-10 flex flex-col gap-4 hover:bg-white/[0.03] transition-colors duration-300"
                >
                  <h3 className="font-label-sm text-[11px] uppercase tracking-[0.25em] text-white/40">
                    {principle.name}
                  </h3>
                  <p className="font-body-lg text-[15px] md:text-[16px] text-white/60 leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Divider />

        {/* ── THE PLATFORM ─────────────────────────────────────────────────── */}
        <section className="relative w-full px-margin-mobile md:px-margin-desktop py-24 md:py-[120px]">
          <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-6">
            <SectionEyebrow text={THE_PLATFORM.eyebrow} />
            <p className="font-body-lg text-[18px] md:text-[22px] text-white/65 leading-relaxed">
              {THE_PLATFORM.body}
            </p>
            <p className="font-body-lg text-[16px] md:text-[18px] text-white/40 leading-relaxed italic">
              {THE_PLATFORM.bodySecondary}
            </p>
          </div>
        </section>

        <Divider />

        {/* ── LOOKING FORWARD ──────────────────────────────────────────────── */}
        <section className="relative w-full px-margin-mobile md:px-margin-desktop py-24 md:py-[120px]">
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.015] to-transparent pointer-events-none" />
          <div className="relative max-w-container-max mx-auto grid md:grid-cols-[1fr_2fr] gap-12 md:gap-24 items-start">
            <div>
              <SectionEyebrow text={LOOKING_FORWARD.eyebrow} />
            </div>
            <div className="flex flex-col gap-5">
              {LOOKING_FORWARD.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={`font-body-lg leading-relaxed ${
                    i === 0
                      ? "font-display-lg text-[22px] md:text-[28px] text-white/75 tracking-tight"
                      : "text-[16px] md:text-[18px] text-white/50"
                  }`}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        <Divider />

        {/* ── FINAL STATEMENT ──────────────────────────────────────────────── */}
        <section className="relative w-full px-margin-mobile md:px-margin-desktop py-32 md:py-[160px]">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[600px] h-[200px] bg-white/[0.015] blur-[80px] rounded-full" />
          </div>
          <div className="relative max-w-container-max mx-auto flex flex-col items-center text-center gap-8">
            <p className="font-display-lg text-[28px] md:text-[48px] lg:text-[64px] leading-tight tracking-tight text-white/80 max-w-4xl">
              {FINAL_STATEMENT}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Link
                href="/inquire"
                className="inline-flex items-center justify-center font-label-sm text-[11px] md:text-[12px] uppercase tracking-[0.15em] text-white bg-white/[0.06] border border-white/20 backdrop-blur-sm px-10 py-4 hover:bg-white/10 hover:border-white/40 transition-all duration-300"
              >
                Request Early Access
              </Link>
              <Link
                href="/coming-soon"
                className="inline-flex items-center justify-center font-label-sm text-[11px] md:text-[12px] uppercase tracking-[0.15em] text-white/40 border border-white/[0.08] px-10 py-4 hover:text-white/70 hover:border-white/20 transition-all duration-300"
              >
                Read the Whitepaper
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
