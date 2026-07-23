export default function Philosophy() {
  return (
    <section id="philosophy" className="relative z-10 w-full border-t border-white/[0.06] px-margin-mobile md:px-margin-desktop py-24 md:py-[140px]">
      {/* Metallic matte translucent background — 20% opacity with blur to see globe behind */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-400/[0.08] via-zinc-500/[0.12] to-zinc-400/[0.06] backdrop-blur-md" />
      {/* Subtle top highlight for metallic sheen */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative max-w-container-max mx-auto flex flex-col items-center text-center">
        <p className="font-label-sm text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 md:mb-6">Our Philosophy</p>
        <h2 className="font-display-lg text-3xl md:text-6xl font-semibold tracking-tight text-white mb-6 md:mb-10 leading-[1.15] md:leading-[1.1]">
          Compliant by Design.<br/>Invisible in Execution.
        </h2>
        <p className="font-body-lg text-[16px] md:text-xl text-white/50 leading-relaxed max-w-3xl px-4 md:px-0">
          We engineer AI that operates seamlessly within highly regulated environments, ensuring absolute data sovereignty and non-harmful integration with foundational legacy systems. Our architecture is designed for institutional permanence, rejecting transient trends in favor of cryptographic verifiable security and strict operational boundaries.
        </p>

      </div>
    </section>
  );
}
