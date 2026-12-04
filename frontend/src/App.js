import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { Toaster } from "sonner";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { About } from "@/components/site/AboutV2";
import { Skills } from "@/components/site/SkillsV2";
import { Experience } from "@/components/site/ExperienceV2";
import { Credentials } from "@/components/site/Credentials";
// import { Projects } from "@/components/site/Projects";
import { Interests } from "@/components/site/Interests";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    let id;
    const raf = (t) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <div className="grain relative min-h-screen bg-background text-foreground">
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Credentials />
        {/* <Projects /> */}
        <Interests />
        <Contact />
      </main>
      <Footer />
      <Toaster position="bottom-right" theme="system" richColors closeButton />
    </div>
  );
}

export default App;
