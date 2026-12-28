import { Download, Menu, MoreHorizontal, X } from "@/lib/icons";
import { AnimatedButton, buttonVariants } from "@/components/ui/animated-button";
import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "@/lib/router-compat";
import { sectionScrollTop } from "@/lib/section-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { playDownloadSound } from "@/hooks/useSoundEffect";
import velorixLogo from "@/assets/velorix-logo.png";
import SnowCap from "@/components/reactbits/SnowCap";

const navLinks = [
  { name: "Home", href: "/#home" },
  { name: "Features", href: "/#features" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "Blog", href: "/blog" },
  { name: "About", href: "/about" },
  { name: "FAQ", href: "/#faq" },
];

const Navbar = () => {
  const { pathname, hash } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollFrameRef = useRef<number | null>(null);

  const scrollToSection = () => {
    if (pathname !== "/" || !hash || isOpen) return;
    const target = document.getElementById(hash.replace(/^#/, ""));
    if (!target) return;
    window.scrollTo({
      top: sectionScrollTop(target.getBoundingClientRect().top, window.scrollY, window.matchMedia("(min-width: 640px)").matches ? 120 : 96),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  useEffect(() => {
    // Scroll sections after late-loading content above them changes the layout.
    if (pathname !== "/" || !hash || isOpen) return;
    let frame = window.requestAnimationFrame(scrollToSection);
    const observer = new ResizeObserver(() => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(scrollToSection);
    });
    const main = document.getElementById("main-content");
    if (main) observer.observe(main);
    const stop = () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
    const events = ["pointerdown", "touchstart", "wheel", "keydown"] as const;
    events.forEach((event) => window.addEventListener(event, stop, { once: true, passive: true }));
    return () => {
      stop();
      events.forEach((event) => window.removeEventListener(event, stop));
    };
  }, [pathname, hash, isOpen]);

  useEffect(() => {
    const updateScrollState = () => {
      scrollFrameRef.current = null;
      const nextValue = window.scrollY > 100;
      setIsScrolled((prev) => (prev === nextValue ? prev : nextValue));
    };

    const handleScroll = () => {
      if (scrollFrameRef.current !== null) return;
      scrollFrameRef.current = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      if (scrollFrameRef.current !== null) {
        window.cancelAnimationFrame(scrollFrameRef.current);
      }
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleDownload = () => {
    playDownloadSound();
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 ${isOpen ? "z-[10000]" : "z-50"} transition-all duration-500 ${
        isScrolled
          ? "bg-background/40 border-b border-primary/10 shadow-[0_8px_32px_-12px_hsl(350_85%_55%/0.25)] backdrop-blur-xl backdrop-saturate-150"
          : "bg-transparent border-b border-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <motion.img
              src={velorixLogo}
              alt="VeloRix"
              width={120}
              height={80}
              loading="eager"
              decoding="async"
              className="h-[4.5rem] sm:h-24 w-auto"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.3 }}
              >
                <Link to={link.href} className="relative text-muted-foreground hover:text-primary transition-colors duration-300 text-sm font-medium group">
                  {link.name}
                  <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary rounded-full group-hover:w-full transition-all duration-300" />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/crew"
              aria-label="Crew"
              className="grid h-10 w-10 place-items-center rounded-md border border-border/40 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <MoreHorizontal className="h-5 w-5" />
            </Link>
            <SnowCap depth={8} overhang={2.5} variation={3}>
              <AnimatedButton variant="hero" size="default" className="pulse-glow" asChild>
                <Link to="/download" onClick={handleDownload}>
                <Download className="w-4 h-4" />
                Download
                </Link>
              </AnimatedButton>
            </SnowCap>
          </div>

          <motion.button
            type="button"
            className="md:hidden text-foreground p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-menu"
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Menu className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        <AnimatePresence onExitComplete={scrollToSection}>
          {isOpen && (
            <motion.div
              id="mobile-nav-menu"
              className="md:hidden mt-4 pb-4 pt-4 mobile-menu-glass rounded-2xl px-4 -mx-2 max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain"
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                  >
                    <Link to={link.href} className="block text-muted-foreground hover:text-primary transition-all text-sm py-2 hover:translate-x-2 duration-200" onClick={() => setIsOpen(false)}>
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                <Link to="/download" className={buttonVariants({ variant: "hero", size: "default", className: "w-full pulse-glow shrink-0" })} onClick={() => { handleDownload(); setIsOpen(false); }}>
                  <Download className="w-4 h-4" />
                  Download APK
                </Link>
                <Link
                  to="/crew"
                  aria-label="Crew"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-md border border-border/40 px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
