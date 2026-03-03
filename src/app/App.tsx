import { useEffect, useState } from "react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Background } from "./components/Background";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { Services } from "./components/Services";
import { ImageSlider } from "./components/ImageSlider";
import { Features } from "./components/Features";
import { Process } from "./components/Process";
import { Gallery } from "./components/Gallery";
import { Testimonials } from "./components/Testimonials";
import { Pricing } from "./components/Pricing";
import { TechStack } from "./components/TechStack";
import { CTA } from "./components/CTA";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import { ParallaxSection } from "./components/ParallaxSection";
import { CustomCursor } from "./components/CustomCursor";
import { useAdaptiveUI } from "./hooks/useAdaptiveUI";

export default function App() {
  const [isBootLoading, setIsBootLoading] = useState(true);
  const { isMobileLike, prefersReducedMotion } = useAdaptiveUI();

  useEffect(() => {
    const bootTimer = window.setTimeout(() => {
      setIsBootLoading(false);
    }, 2800);

    return () => window.clearTimeout(bootTimer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const shouldOptimize = isMobileLike || prefersReducedMotion;
    root.classList.toggle("mobile-optimized", shouldOptimize);

    return () => {
      root.classList.remove("mobile-optimized");
    };
  }, [isMobileLike, prefersReducedMotion]);

  return (
    <>
      <LoadingScreen isVisible={isBootLoading} />
      {!isBootLoading && <CustomCursor />}
      <div className="theme-shell">
        <Background />
        <div className="min-h-screen relative">
          <Navigation />
          <Hero />
          <ParallaxSection strength={22}>
            <Stats />
          </ParallaxSection>
          <ParallaxSection strength={28}>
            <Services />
          </ParallaxSection>
          <ParallaxSection strength={30}>
            <ImageSlider />
          </ParallaxSection>
          <ParallaxSection strength={26}>
            <Features />
          </ParallaxSection>
          <ParallaxSection strength={24}>
            <Process />
          </ParallaxSection>
          <ParallaxSection strength={32}>
            <Gallery />
          </ParallaxSection>
          <ParallaxSection strength={24}>
            <Testimonials />
          </ParallaxSection>
          <ParallaxSection strength={26}>
            <Pricing />
          </ParallaxSection>
          <ParallaxSection strength={20}>
            <TechStack />
          </ParallaxSection>
          <ParallaxSection strength={20}>
            <CTA />
          </ParallaxSection>
          <ParallaxSection strength={18}>
            <Contact />
          </ParallaxSection>
          <ParallaxSection strength={12}>
            <Footer />
          </ParallaxSection>
          <ScrollToTop />
        </div>
      </div>
    </>
  );
}
