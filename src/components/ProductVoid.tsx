export default function ProductVoid() {
  return (
    <section id="access" className="relative z-10 w-full border-t border-white/[0.06] px-margin-mobile md:px-margin-desktop py-24 md:py-[160px]">
      {/* Translucent dark glass background */}
      <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-sm" />
      {/* Top edge sheen */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative max-w-container-max mx-auto flex justify-center">
        <div className="w-full max-w-4xl border border-dashed border-white/[0.1] p-8 md:p-20 flex flex-col items-center justify-center gap-4 bg-white/[0.02] rounded-sm text-center">
          <span className="font-code text-[11px] md:text-[13px] text-white/20 uppercase tracking-[0.3em]">
            [ INFRASTRUCTURE DEPLOYMENT PENDING ]
          </span>
          <span className="font-body-md text-[10px] md:text-[12px] text-white/10 uppercase tracking-[0.15em]">
            Product modules will be deployed here
          </span>
        </div>
      </div>
    </section>
  );
}
