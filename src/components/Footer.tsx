import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-20 w-full border-t border-white/[0.06] py-12 md:py-[80px]">
      {/* Metallic translucent footer background */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-500/[0.06] via-zinc-400/[0.04] to-transparent backdrop-blur-xl" />
      {/* Top sheen */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="relative w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row justify-between gap-12">
        <div className="flex flex-col items-start gap-4">
          <img src="/silnt-logo2.png" alt="SILNT" className="h-10 w-auto object-contain opacity-60" />
          <p className="font-label-sm text-[11px] text-white/25 mt-2 leading-loose">
            © {new Date().getFullYear()} SILNT Infrastructure.<br />All rights reserved.
          </p>
        </div>
        
        <div className="flex flex-col gap-4">
          <span className="font-label-sm text-[11px] text-white/40 uppercase tracking-[0.2em] mb-2">Legal Frameworks</span>
          <Link href="/terms" className="font-body-md text-[13px] text-white/25 hover:text-white/70 transition-colors duration-300">Terms of Service</Link>
          <Link href="/privacy" className="font-body-md text-[13px] text-white/25 hover:text-white/70 transition-colors duration-300">Privacy Policy</Link>
          <Link href="/dpa" className="font-body-md text-[13px] text-white/25 hover:text-white/70 transition-colors duration-300">Data Processing Agreement</Link>
          <Link href="/cookies" className="font-body-md text-[13px] text-white/25 hover:text-white/70 transition-colors duration-300">Cookies Terms</Link>
        </div>
      </div>
    </footer>
  );
}
