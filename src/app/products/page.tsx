import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Products & Offerings | SILNT",
  description:
    "SILNT builds infrastructure for the systems that run the world. Explore our products and platforms.",
};

// ─────────────────────────────────────────────────────────────────────────────
// ✏️  DATA — To add a new product, add an entry to the PRODUCTS array below.
//     Set status to "available" to show a live link, or "coming-soon" for
//     the placeholder state.
// ─────────────────────────────────────────────────────────────────────────────

const PAGE_HEADER = {
  eyebrow: "Products & Offerings",
  headline: "Infrastructure for the future.",
  subline:
    "SILNT builds the platforms and intelligence layers that enterprise engineering teams depend on.",
};

interface Product {
  name: string;
  tagline: string;
  description: string;
  status: "available" | "coming-soon";
  href: string;
  ctaLabel: string;
}

const PRODUCTS: Product[] = [
  {
    name: "PersonaForge",
    tagline: "The Future of Software Evaluation.",
    description:
      "PersonaForge is building the infrastructure that allows engineering teams to understand software before the world does — bringing API evaluation, browser automation, performance testing, and AI system evaluation into a single intelligent workflow.",
    status: "available",
    href: "/products/personaforge",
    ctaLabel: "Explore PersonaForge",
  },
  // ── Add new products below this line ────────────────────────────────────
  // {
  //   name: "ProductName",
  //   tagline: "Short tagline.",
  //   description: "One or two sentence description of the product.",
  //   status: "coming-soon",
  //   href: "/products/product-name",
  //   ctaLabel: "Learn More",
  // },
];

// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main className="flex-grow flex flex-col relative bg-black">

        {/* ── PAGE HEADER ──────────────────────────────────────────────────── */}
        <section className="relative w-full px-margin-mobile md:px-margin-desktop pt-40 pb-16 md:pt-48 md:pb-20 border-b border-white/[0.06]">
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
          <div className="relative max-w-container-max mx-auto">
            <p className="font-label-sm text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-white/25 mb-5">
              {PAGE_HEADER.eyebrow}
            </p>
            <h1 className="font-display-lg text-[36px] md:text-[60px] leading-tight tracking-tight text-white mb-5">
              {PAGE_HEADER.headline}
            </h1>
            <p className="font-body-lg text-[16px] md:text-[20px] text-white/45 max-w-xl leading-relaxed">
              {PAGE_HEADER.subline}
            </p>
          </div>
        </section>

        {/* ── PRODUCT LISTING ──────────────────────────────────────────────── */}
        <section className="relative w-full px-margin-mobile md:px-margin-desktop py-16 md:py-24">
          <div className="max-w-container-max mx-auto flex flex-col gap-px bg-white/[0.06]">
            {PRODUCTS.map((product) => (
              <div
                key={product.name}
                className="bg-black p-8 md:p-12 flex flex-col md:flex-row md:items-start gap-8 md:gap-16 hover:bg-white/[0.02] transition-colors duration-300 group"
              >
                {/* Left: name + status */}
                <div className="md:w-64 flex-shrink-0 flex flex-col gap-3">
                  <h2 className="font-display-lg text-[24px] md:text-[28px] leading-tight tracking-tight text-white">
                    {product.name}
                  </h2>
                  <span
                    className={`inline-flex self-start font-label-sm text-[9px] uppercase tracking-[0.2em] px-3 py-1.5 border ${
                      product.status === "available"
                        ? "text-white/50 border-white/15"
                        : "text-white/25 border-white/[0.08]"
                    }`}
                  >
                    {product.status === "available" ? "Available" : "Coming Soon"}
                  </span>
                </div>

                {/* Right: content */}
                <div className="flex-1 flex flex-col gap-4">
                  <p className="font-display-lg text-[16px] md:text-[18px] text-white/55 leading-snug tracking-tight">
                    {product.tagline}
                  </p>
                  <p className="font-body-lg text-[15px] md:text-[16px] text-white/40 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="mt-2">
                    {product.status === "available" ? (
                      <Link
                        href={product.href}
                        className="inline-flex items-center gap-3 group/cta"
                      >
                        <span className="font-label-sm text-[11px] uppercase tracking-[0.2em] text-white/50 border-b border-white/20 pb-1 group-hover/cta:text-white group-hover/cta:border-white/60 transition-all duration-300">
                          {product.ctaLabel}
                        </span>
                        <span className="text-white/30 group-hover/cta:text-white group-hover/cta:translate-x-1 transition-all duration-300 text-sm">
                          →
                        </span>
                      </Link>
                    ) : (
                      <span className="font-label-sm text-[11px] uppercase tracking-[0.2em] text-white/20">
                        Details coming soon
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FOOTER CTA ───────────────────────────────────────────────────── */}
        <section className="relative w-full px-margin-mobile md:px-margin-desktop py-24 md:py-[120px] border-t border-white/[0.06]">
          <div className="max-w-container-max mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-lg">
              <p className="font-display-lg text-[22px] md:text-[28px] leading-tight tracking-tight text-white/75">
                Enterprise access available now.
              </p>
              <p className="font-body-lg text-[15px] md:text-[16px] text-white/40 leading-relaxed">
                Contact us to discuss how SILNT products integrate into your engineering organisation.
              </p>
            </div>
            <Link
              href="/inquire"
              className="flex-shrink-0 inline-flex items-center justify-center font-label-sm text-[11px] md:text-[12px] uppercase tracking-[0.15em] text-white bg-white/[0.06] border border-white/20 backdrop-blur-sm px-8 py-4 hover:bg-white/10 hover:border-white/40 transition-all duration-300"
            >
              Request Enterprise Access
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
