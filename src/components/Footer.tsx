import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-20 w-full border-t border-white/[0.06] py-12 md:py-[80px]">
      {/* Metallic translucent footer background */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-500/[0.06] via-zinc-400/[0.04] to-transparent backdrop-blur-xl" />
      {/* Top sheen */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="relative w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex flex-col gap-12">

        {/* Top row */}
        <div className="flex flex-col md:flex-row justify-between gap-12">

          {/* Brand */}
          <div className="flex flex-col items-start gap-4">
            <img src="/silnt-logo2.png" alt="SILNT" className="h-10 w-auto object-contain opacity-60" />
            <p className="font-label-sm text-[11px] text-white/25 mt-2 leading-loose">
              © {new Date().getFullYear()} Silent InfraSoft.<br />All rights reserved.
            </p>
          </div>

          {/* Navigation columns */}
          <div className="flex flex-col sm:flex-row gap-10 sm:gap-16">

            {/* Products */}
            <div className="flex flex-col gap-4">
              <span className="font-label-sm text-[11px] text-white/40 uppercase tracking-[0.2em] mb-2">Products</span>
              <Link href="/products" className="font-body-md text-[13px] text-white/25 hover:text-white/70 transition-colors duration-300">All Products</Link>
              <Link href="/products/personaforge" className="font-body-md text-[13px] text-white/25 hover:text-white/70 transition-colors duration-300">PersonaForge</Link>
              <a href="https://beta.silnt.in" target="_blank" rel="noopener noreferrer" className="font-body-md text-[13px] text-white/25 hover:text-white/70 transition-colors duration-300">Beta Testing</a>
            </div>

            {/* Company */}
            <div className="flex flex-col gap-4">
              <span className="font-label-sm text-[11px] text-white/40 uppercase tracking-[0.2em] mb-2">Company</span>
              <Link href="/news" className="font-body-md text-[13px] text-white/25 hover:text-white/70 transition-colors duration-300">News</Link>
              <Link href="/inquire" className="font-body-md text-[13px] text-white/25 hover:text-white/70 transition-colors duration-300">Enterprise Access</Link>
            </div>

            {/* Legal */}
            <div className="flex flex-col gap-4">
              <span className="font-label-sm text-[11px] text-white/40 uppercase tracking-[0.2em] mb-2">Legal</span>
              <Link href="/terms" className="font-body-md text-[13px] text-white/25 hover:text-white/70 transition-colors duration-300">Terms of Service</Link>
              <Link href="/privacy" className="font-body-md text-[13px] text-white/25 hover:text-white/70 transition-colors duration-300">Privacy Policy</Link>
              <Link href="/dpa" className="font-body-md text-[13px] text-white/25 hover:text-white/70 transition-colors duration-300">Legal Notice</Link>
              <Link href="/cookies" className="font-body-md text-[13px] text-white/25 hover:text-white/70 transition-colors duration-300">Cookie Policy</Link>
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
}
