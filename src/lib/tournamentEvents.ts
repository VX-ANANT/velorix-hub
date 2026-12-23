import { SITE_LANGUAGE, SITE_OG_IMAGE, SITE_URL } from "@/lib/seo";

type TournamentTemplate = {
  slug: string;
  name: string;
  game: string;
  keywords: string;
  description: string;
  prize: string;
  entry: string;
  hourIST: number;
  capacity: number;
};

const TEMPLATES: TournamentTemplate[] = [
  {
    slug: "free-fire-solo-scrims",
    name: "VeloRix Free Fire India Solo Scrims",
    game: "Garena Free Fire",
    keywords:
      "Free Fire tournament, Free Fire India tournament, Free Fire solo scrims, Free Fire custom room, FF esports India",
    description:
      "Daily Free Fire and Free Fire India solo scrims on VeloRix. 48 players, custom room ID and password inside the app, anti-cheat checks and UPI payouts for top finishers.",
    prize: "1500",
    entry: "0",
    hourIST: 20,
    capacity: 48,
  },
  {
    slug: "free-fire-squad-battle-royale",
    name: "VeloRix Free Fire India BR Squad Tournament",
    game: "Garena Free Fire MAX",
    keywords:
      "Free Fire India esports, Free Fire BR squad tournament, Free Fire MAX tournament, Free Fire daily scrims India",
    description:
      "Daily Free Fire Battle Royale squad esports tournament in India. 12 squads compete in Bermuda custom rooms with verified scoring and skill-based INR prizes paid via UPI.",
    prize: "2500",
    entry: "20",
    hourIST: 19,
    capacity: 48,
  },
  {
    slug: "bgmi-squad-clash",
    name: "VeloRix BGMI Squad Clash",
    game: "BGMI",
    keywords:
      "BGMI tournament, BGMI India esports, BGMI squad custom room, BGMI daily scrims",
    description:
      "Daily BGMI squad tournament on VeloRix. 25 squads, Erangel classic, custom room ID and password shared before start.",
    prize: "3000",
    entry: "20",
    hourIST: 21,
    capacity: 100,
  },
  {
    slug: "clash-squad-showdown",
    name: "VeloRix Free Fire Clash Squad 4v4 Showdown",
    game: "Garena Free Fire",
    keywords:
      "Free Fire Clash Squad tournament, FF CS 4v4 India, Free Fire esports tournament, Free Fire custom room",
    description:
      "Free Fire Clash Squad 4v4 knockout esports bracket on VeloRix India with best-of-7 rounds, manual anti-cheat review and same-day UPI prize credit.",
    prize: "2000",
    entry: "10",
    hourIST: 22,
    capacity: 48,
  },
];

/** IST is UTC+5:30 — build an ISO timestamp with an explicit +05:30 offset. */
function istIso(daysAhead: number, hourIST: number): string {
  const now = new Date();
  const utcMidnight = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() + daysAhead,
  );
  const date = new Date(utcMidnight);
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}T${String(hourIST).padStart(2, "0")}:00:00+05:30`;
}

/**
 * Event structured data for the recurring daily tournaments.
 * Dates are generated per request so the schema never goes stale.
 */
export function buildTournamentEventsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Upcoming VeloRix Free Fire, Free Fire India & BGMI esports tournaments",
    itemListElement: TEMPLATES.map((template, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SportsEvent",
        "@id": `${SITE_URL}/#event-${template.slug}`,
        name: template.name,
        description: template.description,
        keywords: template.keywords,
        startDate: istIso(1, template.hourIST),
        endDate: istIso(1, template.hourIST + 2),
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
        isAccessibleForFree: template.entry === "0",
        inLanguage: SITE_LANGUAGE,
        sport: template.game,
        url: `${SITE_URL}/download`,
        image: SITE_OG_IMAGE,
        location: {
          "@type": "VirtualLocation",
          name: `${template.game} custom room (VeloRix app)`,
          url: `${SITE_URL}/download`,
        },
        organizer: { "@id": `${SITE_URL}/#organization` },
        offers: {
          "@type": "Offer",
          name: template.entry === "0" ? "Free entry" : "Tournament entry",
          price: template.entry,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/download`,
          validFrom: istIso(0, 0),
        },
        award: `₹${template.prize} prize pool`,
        maximumAttendeeCapacity: template.capacity,
      },
    })),
  };
}
