import { useEffect } from "react";
import { useLocation } from "@/lib/router-compat";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AppGallerySection from "@/components/AppGallerySection";
import StatsSection from "@/components/StatsSection";
import SocialProofBadges from "@/components/SocialProofBadges";
import PartnersRow from "@/components/PartnersRow";
import HowItWorksSection from "@/components/HowItWorksSection";
import FeaturesSection from "@/components/FeaturesSection";
import FAQSection from "@/components/FAQSection";
import DownloadCTA from "@/components/DownloadCTA";
import Footer from "@/components/Footer";
import useExternalLinkSound from "@/hooks/useExternalLinkSound";
import GradualBlur from "@/components/reactbits/GradualBlur";
import BackToTop from "@/components/BackToTop";
import Reveal from "@/components/Reveal";
import PlayerVoices from "@/components/PlayerVoices";
import FrameParallax from "@/components/FrameParallax";
import PlayerCardSection from "@/components/PlayerCardSection";
import {
  NAV_SCROLL_OFFSET,
  computeSectionScrollTop,
  extractSectionId,
  resolveScrollBehavior,
} from "@/lib/navigation";

const Index = () => {
  useExternalLinkSound();
  const location = useLocation();

  useEffect(() => {
    const sectionId = extractSectionId(location.hash);
    if (!sectionId) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (sectionId === "home") {
      const timer = window.setTimeout(() => {
        window.scrollTo({
          top: 0,
          behavior: resolveScrollBehavior(window.scrollY, prefersReducedMotion),
        });
      }, 60);
      return () => window.clearTimeout(timer);
    }

    let cancelled = false;
    let attempts = 0;
    let timerId: number | null = null;

    const tryScroll = () => {
      if (cancelled) return;
      const target = document.getElementById(sectionId);
      if (target) {
        const top = computeSectionScrollTop(
          target.getBoundingClientRect().top,
          window.scrollY,
          NAV_SCROLL_OFFSET,
        );
        window.scrollTo({
          top,
          behavior: resolveScrollBehavior(top - window.scrollY, prefersReducedMotion),
        });
        return;
      }
      if (attempts < 12) {
        attempts += 1;
        timerId = window.setTimeout(tryScroll, 60);
      }
    };

    // Wait briefly so AnimatePresence route enter and scrollRestoration settle first.
    timerId = window.setTimeout(tryScroll, 120);

    return () => {
      cancelled = true;
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-background overflow-x-clip relative">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Global fixed reddish blur at bottom edge */}
      <div className="global-bottom-glow" aria-hidden="true" />

      <Navbar />
      <main id="main-content">
        <HeroSection />
        <Reveal><PartnersRow /></Reveal>
        <Reveal><FeaturesSection /></Reveal>
        <Reveal><AppGallerySection /></Reveal>
        <FrameParallax />
        <PlayerCardSection />
        <Reveal><HowItWorksSection /></Reveal>
        <Reveal><SocialProofBadges /></Reveal>
        <Reveal><PlayerVoices /></Reveal>
        <Reveal><FAQSection /></Reveal>
        <DownloadCTA />
      </main>
      <Footer />

      <BackToTop />

      {/* Global page-level gradual blur at the bottom viewport edge */}
      <GradualBlur
        target="page"
        position="bottom"
        height="4.5rem"
        strength={1.8}
        divCount={5}
        curve="ease-out"
        opacity={0.9}
      />
    </div>
  );
};

export default Index;
