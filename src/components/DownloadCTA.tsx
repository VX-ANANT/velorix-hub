import { GlassDownloadLink } from "@/components/liquid-glass/DownloadActions";
import { motion } from "framer-motion";
import IPhoneMockup from "@/components/IPhoneMockup";
import SnowCap from "@/components/reactbits/SnowCap";
import { appScreens } from "@/data/appScreens";

const DownloadCTA = () => {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SnowCap block depth={12} overhang={3.5} variation={9}>
            <div className="vx-panel grid w-full items-center gap-10 p-8 sm:p-12 md:grid-cols-[1.2fr_1fr]">
              <div className="vx-grid-bg absolute inset-0 pointer-events-none" aria-hidden="true" />
              <div className="relative text-center md:text-left">
                <p className="inline-flex items-center gap-3 text-[13px] font-medium tracking-[0.02em] text-muted-foreground">
                  <span aria-hidden="true" className="h-px w-7 bg-primary/80" />
                  <span>Free on Android 7.0+</span>
                </p>
                <h2 className="mt-4 font-display text-4xl leading-tight text-foreground sm:text-6xl">
                  Your next lobby <span className="text-gradient text-glow">starts tonight.</span>
                </h2>
                <p className="mt-4 max-w-md text-muted-foreground md:mx-0 mx-auto">
                  Grab the app, join a room, and see how you stack up. iOS is on the way.
                </p>
                <div className="mt-8"><GlassDownloadLink>Download for Android</GlassDownloadLink></div>
              </div>
              <div className="relative mx-auto h-72 w-52 sm:h-80">
                <div className="absolute inset-0 rounded-full bg-primary/30 blur-[90px]" />
                <div className="relative rotate-6 translate-y-6">
                  <IPhoneMockup src={appScreens[1].src} alt={appScreens[1].alt} />
                </div>
              </div>
            </div>
          </SnowCap>
        </motion.div>
      </div>
    </section>
  );
};

export default DownloadCTA;
