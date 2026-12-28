import type React from "react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import googlePlayIcon from "@/assets/logos/google-play.png";
import appStoreIcon from "@/assets/logos/app-store.png";

const badges: Array<{
  label: string;
  rating: string;
  icon?: React.ReactNode;
  iconImg?: string;
  stars?: number;
  starColor?: string;
  href?: string;
  comingSoon?: boolean;
}> = [
  {
    label: "Trustpilot",
    rating: "4.5",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 1L15.09 7.26L22 8.27L17 13.14L18.18 20.02L12 16.77L5.82 20.02L7 13.14L2 8.27L8.91 7.26L12 1Z"
          fill="#00B67A"
        />
      </svg>
    ),
    stars: 4.5,
    starColor: "#00B67A",
    href: "https://www.trustpilot.com/review/velorix-esports.tech",
  },
  {
    label: "Google Play",
    rating: "4.6",
    iconImg: googlePlayIcon,
    stars: 4.6,
    starColor: "#EA4335",
  },
  {
    label: "App Store",
    rating: "iOS Coming Soon",
    iconImg: appStoreIcon,
    comingSoon: true,
  },
];

const Stars = ({ count, color }: { count: number; color: string }) => (
  <span className="flex gap-[2px] text-[12px] leading-none" aria-hidden="true">
    {[1, 2, 3, 4, 5].map((i) => (
      <span
        key={i}
        style={{
          color: i <= Math.floor(count) ? color : "hsl(0 0% 25%)",
          opacity: i <= count ? 1 : 0.3,
        }}
      >
        ★
      </span>
    ))}
  </span>
);

const SocialProofBadges = () => {
  const trustpilotWidgetRef = useRef<HTMLDivElement | null>(null);
  const [widgetMounted, setWidgetMounted] = useState(false);

  useEffect(() => {
    setWidgetMounted(true);
  }, []);

  useEffect(() => {
    if (!widgetMounted) return;
    if (
      /bot|crawler|spider|Google-InspectionTool|Lighthouse/i.test(
        navigator.userAgent,
      )
    )
      return;
    let attempts = 0;

    const loadTrustpilotWidget = () => {
      const trustpilot = (
        window as Window & {
          Trustpilot?: {
            loadFromElement?: (element: Element, forceReload?: boolean) => void;
          };
        }
      ).Trustpilot;

      if (trustpilot?.loadFromElement && trustpilotWidgetRef.current) {
        trustpilot.loadFromElement(trustpilotWidgetRef.current, true);
        return true;
      }

      return false;
    };

    if (loadTrustpilotWidget()) return;

    const interval = window.setInterval(() => {
      attempts += 1;

      if (loadTrustpilotWidget() || attempts >= 20) {
        window.clearInterval(interval);
      }
    }, 500);

    return () => window.clearInterval(interval);
  }, [widgetMounted]);

  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-6 md:gap-10 flex-wrap">
          {badges.map((b, i) => {
            const inner = (
              <motion.div
                className="flex items-center gap-2 group"
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
              >
                {b.icon ? (
                  b.icon
                ) : (
                  <img
                    src={b.iconImg}
                    alt={b.label}
                    className="w-[18px] h-[18px] object-contain"
                  />
                )}
                <span className="text-[13px] font-medium text-foreground/70 group-hover:text-foreground transition-colors">
                  {b.label}
                </span>
                {b.comingSoon ? (
                  <span className="rounded-full border border-border/60 px-2 py-0.5 text-[11px] font-semibold text-foreground/80">
                    {b.rating}
                  </span>
                ) : (
                  <>
                    <Stars count={b.stars ?? 0} color={b.starColor ?? ""} />
                    <span className="text-[13px] font-semibold text-foreground/90">
                      {b.rating}
                    </span>
                  </>
                )}
              </motion.div>
            );

            return b.href ? (
              <a
                key={b.label}
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {inner}
              </a>
            ) : (
              <div key={b.label}>{inner}</div>
            );
          })}
        </div>

        <motion.div
          className="mx-auto mt-5 max-w-md"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.18, duration: 0.45 }}
        >
          <div className="glass-strong rounded-2xl border border-border/60 px-4 py-4 text-center shadow-card">
            <p className="mb-3 text-sm text-muted-foreground">
              Enjoying VeloRix?{" "}
              <span className="text-foreground">
                Drop a quick review on Trustpilot.
              </span>
            </p>
            {/* Mount after hydration so Trustpilot cannot mutate the SSR tree early. */}
            {widgetMounted ? (
              <div
                ref={trustpilotWidgetRef}
                className="trustpilot-widget [&_iframe]:invert [&_iframe]:hue-rotate-180"
                data-locale="en-US"
                data-template-id="56278e9abfbbba0bdcd568bc"
                data-businessunit-id="69ab097b6d848fc9d60bf128"
                data-style-height="52px"
                data-style-width="100%"
                data-theme="dark"
                data-token="a7c54dba-c0d0-4d6f-8444-56d348f63941"
              />
            ) : (
              <div className="h-[52px]" aria-hidden="true" />
            )}
          </div>
        </motion.div>

        <motion.p
          className="text-center text-[13px] text-muted-foreground mt-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          Trusted by{" "}
          <span className="text-foreground font-semibold">4,24,000+</span>{" "}
          players across India
        </motion.p>
      </div>
    </section>
  );
};

export default SocialProofBadges;
