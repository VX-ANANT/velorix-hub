import { ReactNode, useEffect, useState, lazy, Suspense } from "react";
import {
  ClientOnly,
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  Scripts,
  useRouter,
  useRouterState,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import { QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import LoadingSplash from "@/components/LoadingSplash";
import CookieConsent from "@/components/CookieConsent";
import RouteProgress from "@/components/RouteProgress";
import LiveWinnerToast from "@/components/LiveWinnerToast";
import ConnectivityWatcher from "@/components/ConnectivityWatcher";
import ClickSpark from "@/components/reactbits/ClickSpark";
import NotFound from "@/pages/NotFound";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import { publicRelease } from "@/data/releases";
import {
  ORGANIZATION_KNOWS_ABOUT,
  SITE_KEYWORDS_META,
  SITE_LANGUAGE,
  SITE_LOCALE,
  SITE_LOCALE_ALTERNATE,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_OG_IMAGE_ALT,
  SITE_OG_IMAGE_HEIGHT,
  SITE_OG_IMAGE_TYPE,
  SITE_OG_IMAGE_WIDTH,
  SITE_TWITTER,
  SITE_URL,
} from "@/lib/seo";
import appCss from "../styles.css?url";

const SPLASH_STORAGE_KEY = "velorix-splash-shown";

const SITE_TITLE = "VeloRix Tournaments – Free Fire & BGMI Esports App";
const SITE_DESCRIPTION =
  "Play daily Free Fire, Free Fire India & BGMI custom room tournaments on VeloRix. Win real UPI cash prizes with anti-cheat play. Download free Android APK.";
const OG_IMAGE = SITE_OG_IMAGE;

const GTM_ID = "GTM-T9XSDVX6";

const GTM_SNIPPET = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`;

// Google Reader Revenue Manager (Publisher Center) CMS sync snippet
const SWG_BASIC_SNIPPET = `(self.SWG_BASIC = self.SWG_BASIC || []).push(function(basicSubscriptions){
  basicSubscriptions.init({
    type: "NewsArticle",
    isPartOfType: ["Product"],
    isPartOfProductId: "CAow39XHDA:openaccess",
    clientOptions: { theme: "dark", lang: "en" },
  });
});`;


const mobileApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: SITE_NAME,
  alternateName: [
    "VeloRix",
    "VeloRix Esports",
    "VeloRix Free Fire Tournament App",
    "VeloRix Free Fire India Tournaments",
    "VeloRix Free Fire Esports App",
    "VeloRix BGMI Tournament App",
  ],
  operatingSystem: "Android 7.0+",
  applicationCategory: "GameApplication",
  genre: ["Esports", "Battle Royale", "Action", "Competitive Gaming"],
  inLanguage: SITE_LANGUAGE,
  countryOfOrigin: { "@type": "Country", name: "India" },
  description:
    "Free Fire, Free Fire India, Free Fire Esports, BGMI and Call of Duty Mobile tournament platform for India. Compete in daily custom room scrims, Clash Squad and Battle Royale matches for skill-based cash prizes paid via UPI.",
  keywords:
    "Free Fire tournaments, Free Fire India esports, Free Fire MAX, BGMI tournaments, custom room scrims, UPI cash prizes",
  about: [
    { "@type": "Thing", name: "Free Fire tournaments" },
    { "@type": "Thing", name: "Free Fire India esports" },
    { "@type": "Thing", name: "Free Fire MAX custom room scrims" },
    { "@type": "Thing", name: "BGMI tournaments India" },
  ],
  featureList: [
    "Daily Free Fire and Free Fire India tournaments",
    "Clash Squad 4v4 and Battle Royale custom room scrims",
    "BGMI and Call of Duty Mobile esports tournaments",
    "Custom room ID and password delivered inside the app",
    "Skill-based cash prizes paid via UPI",
    "Anti-cheat verification for every match result",
  ],
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
    description: "Free download",
    availability: "https://schema.org/InStock",
  },
  downloadUrl: `${SITE_URL}/download`,
  installUrl: `${SITE_URL}/download`,
  fileSize: publicRelease.sizeLabel,
  softwareVersion: publicRelease.version,
  image: OG_IMAGE,
  screenshot: OG_IMAGE,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.5",
    ratingCount: "1000",
  },
  author: { "@type": "Organization", name: "VeloRix", url: SITE_URL },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: [
    "VeloRix",
    "VeloRix Esports",
    "VeloRix Free Fire India",
    "VeloRix Free Fire Esports",
  ],
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/velorix-favicon.png`,
    width: 512,
    height: 512,
  },
  image: OG_IMAGE,
  description:
    "India-focused mobile esports tournament platform for Free Fire, Free Fire India, Free Fire MAX, BGMI and Call of Duty Mobile. Skill-based Free Fire esports tournaments with real INR cash prizes paid via UPI.",
  email: "service.veloxyra@gmail.com",
  publishingPrinciples: `${SITE_URL}/terms`,
  ethicsPolicy: `${SITE_URL}/privacy`,
  correctionsPolicy: `${SITE_URL}/changelog`,
  actionableFeedbackPolicy: `${SITE_URL}/contact`,
  disambiguatingDescription:
    "Skill-based esports tournament platform operating in India, not gambling or betting. Players must be 18+. Personal data is handled under India's Digital Personal Data Protection (DPDP) Act, 2023.",
  foundingDate: "2026",
  areaServed: { "@type": "Country", name: "India" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "VeloRix Daily Mobile Esports Tournaments",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Free-Entry Daily Custom Room Scrims",
          description: "Zero-entry-fee daily practice rooms for Free Fire, Free Fire MAX, and BGMI squads.",
        },
        price: "0",
        priceCurrency: "INR",
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Skill-Based Cash Prize Tournaments",
          description: "Structured Solo, Duo, Squad Battle Royale and Clash Squad 4v4 competitions for 18+ players with UPI payouts.",
        },
        priceCurrency: "INR",
      },
    ],
  },
  sameAs: [
    "https://www.instagram.com/velorix_tournaments",
    "https://x.com/Anant__sgh",
    "https://www.trustpilot.com/review/velorix-esports.tech",
  ],
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  knowsAbout: ORGANIZATION_KNOWS_ABOUT,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "Grievance Officer",
      email: "service.veloxyra@gmail.com",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
      url: `${SITE_URL}/refunds`,
    },
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "service.veloxyra@gmail.com",
      url: `${SITE_URL}/contact`,
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
    {
      "@type": "ContactPoint",
      contactType: "technical support",
      email: "service.veloxyra@gmail.com",
      url: `${SITE_URL}/developers`,
      availableLanguage: ["en"],
    },
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  alternateName: [
    "VeloRix",
    "VeloRix Free Fire Tournaments",
    "VeloRix Free Fire India Esports",
  ],
  description: SITE_DESCRIPTION,
  inLanguage: ["en-IN", "en"],
  publisher: { "@id": `${SITE_URL}/#organization` },
  copyrightHolder: { "@id": `${SITE_URL}/#organization` },
};

const SiteGlassToaster = lazy(() => import("@/components/liquid-glass/SiteGlassToaster"));

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3, ease: "easeOut" as const },
  },
};

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.sessionStorage.getItem(SPLASH_STORAGE_KEY) === "1") return;

    setShowSplash(true);
    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem(SPLASH_STORAGE_KEY, "1");
      setShowSplash(false);
    }, 1700);

    return () => window.clearTimeout(timer);
  }, []);

  // ported from main.tsx — offline/slow-network runtime caching (production only)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator) || !import.meta.env.PROD) return;

    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Silent fail — offline support just won't be available
    });
  }, []);

  // Load Google News scripts only for real visitors, after first interaction.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (/bot|crawl|spider|lighthouse|inspection/i.test(navigator.userAgent)) return;
    let done = false;
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    const load = () => {
      if (done) return;
      done = true;
      events.forEach((e) => window.removeEventListener(e, load));
      const inline = document.createElement("script");
      inline.text = SWG_BASIC_SNIPPET;
      document.head.appendChild(inline);
      for (const src of [
        "https://news.google.com/swg/js/v1/publisher.js",
        "https://news.google.com/swg/js/v1/swg-basic.js",
      ]) {
        const s = document.createElement("script");
        s.src = src;
        s.async = true;
        document.head.appendChild(s);
      }
    };
    events.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, load));
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <ClientOnly><Suspense fallback={null}><SiteGlassToaster /></Suspense></ClientOnly>
        <RouteProgress />
        <ClickSpark
          sparkColor="hsl(350 85% 65%)"
          sparkCount={10}
          sparkRadius={18}
          sparkSize={12}
          duration={500}
        >
          <ConnectivityWatcher>
            <AnimatePresence mode="wait">
              <motion.div
                key={pathname}
                initial="initial"
                animate="enter"
                exit="exit"
                variants={pageVariants}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
            <CookieConsent />
            <LiveWinnerToast />
          </ConnectivityWatcher>
        </ClickSpark>
        <AnimatePresence>{showSplash ? <LoadingSplash /> : null}</AnimatePresence>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

function RootErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center text-foreground">
      <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
        This page didn&apos;t load
      </h1>
      <p className="max-w-md text-sm text-muted-foreground">
        Something broke on our side. Try again — if it keeps happening, head back
        to the home page.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Try again
        </button>
        <a
          href="/"
          className="rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
        >
          Go home
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "keywords", content: SITE_KEYWORDS_META },
      { name: "author", content: SITE_NAME },
      { name: "application-name", content: SITE_NAME },
      { name: "apple-mobile-web-app-title", content: SITE_NAME },
      { name: "language", content: SITE_LANGUAGE },
      { name: "geo.region", content: "IN" },
      { name: "geo.placename", content: "India" },
      { name: "distribution", content: "global" },
      { name: "rating", content: "general" },
      { name: "theme-color", content: "#000000" },
      {
        name: "robots",
        content:
          "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
      },
      {
        name: "googlebot",
        content:
          "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
      },
      { name: "google-adsense-account", content: "ca-pub-3064459777007630" },
      {
        name: "google-site-verification",
        content: "WWfNXAaKIjBPh61UtDgFYzshFicSoPwLWAV4H-IKKpM",
      },
      {
        name: "trustpilot-one-time-domain-verification-id",
        content: "ff962865-ca0f-4d17-81be-c6b338f05ed3",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: SITE_LOCALE },
      { property: "og:locale:alternate", content: SITE_LOCALE_ALTERNATE },
      { property: "og:url", content: SITE_URL },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:type", content: SITE_OG_IMAGE_TYPE },
      { property: "og:image:alt", content: SITE_OG_IMAGE_ALT },
      { property: "og:image:width", content: SITE_OG_IMAGE_WIDTH },
      { property: "og:image:height", content: SITE_OG_IMAGE_HEIGHT },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: SITE_TWITTER },
      { name: "twitter:creator", content: SITE_TWITTER },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: SITE_OG_IMAGE_ALT },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/velorix-favicon.png" },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/apple-touch-icon.png",
      },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap",
      },
      {
        rel: "alternate",
        type: "text/plain",
        href: "/llms.txt",
        title: "llms.txt (AI content index)",
      },
      {
        rel: "alternate",
        type: "text/plain",
        href: "/llms-full.txt",
        title: "llms-full.txt (full text for AI)",
      },
      {
        rel: "alternate",
        type: "text/markdown",
        href: "/md/index.md",
        title: "Markdown version of this page",
      },
    ],
    scripts: [
      { children: GTM_SNIPPET },
      // Google News (publisher.js / swg-basic.js) is injected client-side after
      // the first real user interaction — see useDeferredGoogleNews below — so
      // Googlebot's renderer never fetches news.google.com resources that its
      // own robots.txt blocks (avoids "Page resources couldn't be loaded").


      {
        src: "https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js",
        async: true,
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(mobileApplicationJsonLd),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(organizationJsonLd),
      },
      { type: "application/ld+json", children: JSON.stringify(websiteJsonLd) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: RootErrorComponent,
});
