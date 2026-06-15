import Header from "@/components/Header";
import HeroGlobe from "@/components/HeroGlobe";
import Philosophy from "@/components/Philosophy";

import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-grow flex flex-col relative">
        <HeroGlobe />
        <Philosophy />
      </main>
      <Footer />
    </>
  );
}
