import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import IPhoneMockup from "@/components/IPhoneMockup";
import { appScreens } from "@/data/appScreens";
import { ChevronLeft, ChevronRight } from "@/lib/icons";
import { playSound } from "@/hooks/useSoundEffect";
import GradualBlur from "@/components/reactbits/GradualBlur";

const galleryImages = appScreens;

const features = [
  { title: "Live Tournaments", desc: "Join real-time competitions" },
  { title: "Leaderboards", desc: "Track your ranking" },
  { title: "Rewards", desc: "Win exciting prizes" },
  { title: "Community", desc: "Connect with gamers" },
];

const AppGallerySection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [allowAutoplay, setAllowAutoplay] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { ref, isInView } = useScrollAnimation(0.1);

  useEffect(() => {
    queueMicrotask(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const syncAutoplay = () => {
      setAllowAutoplay(mediaQuery.matches && !document.hidden);
    };

    syncAutoplay();
    document.addEventListener("visibilitychange", syncAutoplay);

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", syncAutoplay);
    } else {
      mediaQuery.addListener(syncAutoplay);
    }

    return () => {
      document.removeEventListener("visibilitychange", syncAutoplay);

      if (typeof mediaQuery.removeEventListener === "function") {
        mediaQuery.removeEventListener("change", syncAutoplay);
      } else {
        mediaQuery.removeListener(syncAutoplay);
      }
    };
  }, []);

  useEffect(() => {
    if (!allowAutoplay || shouldReduceMotion || !isInView) return;

    const interval = window.setInterval(() => {
      setDirection(1);
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
    }, 5500);

    return () => window.clearInterval(interval);
  }, [allowAutoplay, isInView, shouldReduceMotion]);

  const slideVariants = {
    enter: (slideDirection: number) => ({
      x: shouldReduceMotion ? 0 : slideDirection > 0 ? 180 : -180,
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.97,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (slideDirection: number) => ({
      zIndex: 0,
      x: shouldReduceMotion ? 0 : slideDirection < 0 ? 180 : -180,
      opacity: 0,
      scale: shouldReduceMotion ? 1 : 0.97,
    }),
  };

  const navigate = useCallback((dir: number) => {
    playSound("/sounds/external-link.mp3", 0.2);
    setDirection(dir);
    setCurrentSlide((prev) => {
      const next = prev + dir;
      return next < 0 ? galleryImages.length - 1 : next % galleryImages.length;
    });
  }, []);

  return (
    <section className="relative py-24 overflow-x-hidden overflow-y-visible" ref={ref}>
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-mesh-gradient opacity-30" />
      <div className="section-top-blur absolute inset-x-0 -top-20 h-40 pointer-events-none sm:-top-24 sm:h-48" aria-hidden="true" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="text-foreground">App </span>
            <span>Gallery</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Step inside the tournament command center—from discovery to rewards.
          </p>
        </motion.div>

        <motion.div
          className="relative mb-12"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="relative h-[60vh] max-h-[600px]">
          {hydrated ? (
            <>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="glass group absolute left-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full transition-colors hover:border-primary/50 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Show previous app screen"
              >
                <ChevronLeft className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
              <button
                type="button"
                onClick={() => navigate(1)}
                className="glass group absolute right-4 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full transition-colors hover:border-primary/50 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Show next app screen"
              >
                <ChevronRight className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
            </>
          ) : null}

          <div className="relative flex h-full items-center justify-center overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />

            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentSlide}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={
                  shouldReduceMotion
                    ? { duration: 0.18 }
                    : {
                        x: { type: "spring", stiffness: 220, damping: 30 },
                        opacity: { duration: 0.18 },
                        scale: { duration: 0.18 },
                      }
                }
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="relative flex items-center justify-center gap-6 lg:gap-10">
                  {hydrated ? (
                    <IPhoneMockup
                      src={galleryImages[(currentSlide - 1 + galleryImages.length) % galleryImages.length].src}
                      alt=""
                      className="gallery-phone-side hidden h-[42vh] max-h-[440px] w-auto md:block"
                    />
                  ) : null}
                  <div className="relative">
                    <div className="absolute -inset-10 rounded-full bg-primary/25 blur-3xl" aria-hidden="true" />
                    <IPhoneMockup
                      src={galleryImages[currentSlide].src}
                      alt={galleryImages[currentSlide].alt}
                      className="relative h-[54vh] max-h-[560px] w-auto"
                    />
                    <span className="absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                      {String(currentSlide + 1).padStart(2, "0")} / {galleryImages[currentSlide].title}
                    </span>
                  </div>
                  {hydrated ? (
                    <IPhoneMockup
                      src={galleryImages[(currentSlide + 1) % galleryImages.length].src}
                      alt=""
                      className="gallery-phone-side hidden h-[42vh] max-h-[440px] w-auto md:block"
                    />
                  ) : null}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          </div>

          {hydrated ? (
            <div className="mt-12 flex flex-wrap justify-center gap-x-1 gap-y-0">
              {galleryImages.map((_, index) => (
                <button
                  type="button"
                  key={index}
                  onClick={() => {
                    playSound("/sounds/external-link.mp3", 0.15);
                    setDirection(index > currentSlide ? 1 : -1);
                    setCurrentSlide(index);
                  }}
                  className="flex min-h-11 min-w-11 items-center justify-center rounded-full p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`Go to slide ${index + 1}`}
                >
                  <span className={`block h-2 rounded-full transition-all duration-300 ${currentSlide === index ? "w-8 bg-primary shadow-neon" : "w-2 bg-muted-foreground/30"}`} />
                </button>
              ))}
            </div>
          ) : null}
        </motion.div>

        <motion.div
          className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ staggerChildren: 0.09, delayChildren: 0.3 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 28, rotateX: -10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ type: "spring", stiffness: 150, damping: 20, delay: index * 0.07 }}
              whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.01 }}
              className="group min-w-0"
            >
              <div className="glass flex min-h-36 flex-col items-center justify-center rounded-xl px-3 py-5 text-center transition-all duration-300 hover:border-primary/40 hover:shadow-soft sm:min-h-0 sm:p-5">
                <h3 className="w-full break-words text-sm font-semibold text-foreground transition-colors group-hover:text-primary sm:text-base">
                  {feature.title}
                </h3>
                <p className="mt-2 w-full break-words text-xs leading-5 text-muted-foreground sm:text-sm">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <GradualBlur target="parent" position="bottom" height="5rem" strength={1.5} divCount={4} opacity={0.85} />
    </section>
  );
};

export default AppGallerySection;
