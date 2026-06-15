import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function DPAPage() {
  return (
    <>
      <Header />
      <main className="flex-grow flex flex-col relative min-h-screen pt-40 pb-24 px-margin-mobile md:px-margin-desktop bg-black">
        <div className="relative max-w-4xl mx-auto w-full flex flex-col z-10">
          <h1 className="font-display-lg text-[36px] md:text-[56px] font-medium tracking-tight text-white mb-16 leading-[1.1]">
            Data Processing Agreement
          </h1>
          <div className="font-body-md text-[16px] text-white/60 leading-relaxed whitespace-pre-wrap">
            {/* Blank for now */}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
