import { CssBackdrop } from "@/components/backdrop/CssBackdrop";
import { Scene } from "@/components/three/Scene";
import { About } from "@/components/sections/About";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";
import { Cursor } from "@/components/ui/Cursor";
import { Footer } from "@/components/ui/Footer";
import { Nav } from "@/components/ui/Nav";
import { SmoothScroll } from "@/components/ui/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <CssBackdrop />
      <Scene />
      <Cursor />
      <Nav />
      <main id="main" className="relative">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Work />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
