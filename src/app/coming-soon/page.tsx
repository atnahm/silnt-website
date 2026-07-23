import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Coming Soon | SILNT",
  description: "This resource is currently in preparation. Check back soon.",
};

export default function ComingSoonPage() {
  return (
    <>
      <Header />
      <main className="flex-grow flex flex-col relative bg-black">
        <section className="relative min-h-screen flex flex-col items-center justify-center w-full px-margin-mobile md:px-margin-desktop pt-32 pb-24 overflow-hidden">
          {/* Ambient glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[500px] h-[300px] bg-white/[0.02] blur-[100px] rounded-full" />
          </div>

          <div className="relative max-w-2xl mx-auto text-center flex flex-col items-center gap-6 md:gap-8">
            <p className="font-label-sm text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-white/25">
              In Preparation
            </p>

            <h1 className="font-display-lg text-[36px] md:text-[56px] leading-tight tracking-tight text-white">
              Coming Soon.
            </h1>

            <div className="w-12 h-px bg-white/20" />

            <p className="font-body-lg text-[16px] md:text-[18px] text-white/45 leading-relaxed max-w-md">
              This resource is currently being prepared. We will make it available shortly.
            </p>

            <div className="mt-4 flex flex-col sm:flex-row gap-4">
              <Link
                href="/inquire"
                className="inline-flex items-center justify-center font-label-sm text-[11px] md:text-[12px] uppercase tracking-[0.15em] text-white bg-white/[0.06] border border-white/20 backdrop-blur-sm px-8 py-4 hover:bg-white/10 hover:border-white/40 transition-all duration-300"
              >
                Request Early Access
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center font-label-sm text-[11px] md:text-[12px] uppercase tracking-[0.15em] text-white/40 border border-white/[0.08] px-8 py-4 hover:text-white/70 hover:border-white/20 transition-all duration-300"
              >
                Return Home
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
