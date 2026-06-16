"use client";

import Link from "next/link";
import NewsTicker from "./NewsTicker";
import { useState } from "react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex flex-col">
      <NewsTicker />
      <nav className="bg-black/40 backdrop-blur-2xl border-b border-white/[0.06] relative">
        <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
          <Link href="/" className="flex items-center z-50">
            <img src="/silnt-logo1.png" alt="SILNT Logo" className="h-10 md:h-14 w-auto object-contain" />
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
          <button 
            className="md:hidden text-white/70 p-2 hover:text-white transition-colors z-50 flex flex-col justify-center items-center w-10 h-10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className={`bg-current block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMobileMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`}></span>
            <span className={`bg-current block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
            <span className={`bg-current block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMobileMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`}></span>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div className={`md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-3xl border-b border-white/[0.06] transition-all duration-300 ease-in-out overflow-hidden ${isMobileMenuOpen ? 'max-h-96 py-6' : 'max-h-0 py-0 border-b-0'}`}>
          <div className="flex flex-col items-center gap-8 px-margin-mobile">
            <Link href="/news" onClick={() => setIsMobileMenuOpen(false)} className="font-label-sm text-[14px] uppercase tracking-[0.15em] text-white/70 hover:text-white transition-colors duration-300">
              News
            </Link>
            <a href="https://beta.silnt.in" target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)} className="font-label-sm text-[14px] uppercase tracking-[0.15em] text-white/70 hover:text-white transition-colors duration-300">
              Beta Testing
            </a>
            <Link href="/inquire" onClick={() => setIsMobileMenuOpen(false)} className="inline-flex items-center justify-center font-label-sm text-[14px] uppercase tracking-[0.15em] text-white border border-white/20 px-8 py-3 w-full hover:bg-white/10 hover:border-white/40 transition-all duration-300">
              Enterprise Access
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
}
