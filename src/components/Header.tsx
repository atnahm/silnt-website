import Link from "next/link";
import NewsTicker from "./NewsTicker";

export default function Header() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex flex-col">
      <NewsTicker />
      <nav className="bg-black/40 backdrop-blur-2xl border-b border-white/[0.06]">
        <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
          <Link href="/" className="flex items-center">
            <img src="/silnt-logo1.png" alt="SILNT Logo" className="h-14 w-auto object-contain" />
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link href="/news" className="font-label-sm text-[12px] uppercase tracking-[0.15em] text-white/50 hover:text-white transition-colors duration-300">
              News
            </Link>
            <a href="https://beta.silnt.in" target="_blank" rel="noopener noreferrer" className="font-label-sm text-[12px] uppercase tracking-[0.15em] text-white/50 hover:text-white transition-colors duration-300">
              Beta Testing
            </a>
            <Link href="/inquire" className="inline-flex items-center justify-center font-label-sm text-[12px] uppercase tracking-[0.15em] text-white border border-white/20 px-6 py-2.5 hover:bg-white/10 hover:border-white/40 transition-all duration-300">
              Enterprise Access
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white/70 p-2 hover:text-white transition-colors">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
