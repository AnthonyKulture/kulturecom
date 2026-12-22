import type { Lang } from "~/i18n/ui";
import { ui } from "~/i18n/ui";

type Translations = (typeof ui)[Lang];

/**
 * Single source of truth for the case-study pages AND the project grid.
 *
 * Maps each on-page POSITION to its project ENTITY key (project1..project10 in
 * the i18n files), its hero asset, the canonical URL of the live client site,
 * and the display number. `projects-data.ts` builds the homepage/work grid from
 * this same list, so the slug ↔ asset ↔ order mapping can never drift between
 * the grid and the detail pages.
 *
 * Display order: Plein Cintre → Oqoo & Co → Adaly Yacht → Surly → Eden Rock → Sun Beach House → Royal Yacht → Movida → AlexAlu → CK Atelier.
 */
export interface CaseStudyMeta {
  /** URL slug — stable across locales (/projets/<slug>/ ↔ /en/work/<slug>/). */
  slug: string;
  /** i18n entity key (project1..project10) the deep fields are read from. */
  key: string;
  /** Hero image (also the video poster when `video` is set). */
  image: string;
  /** Optional hero video. */
  video?: string;
  /** Optional video for the homepage card only (WorkCards.astro); `image` is its poster. */
  cardVideo?: string;
  /** Upright cut of `cardVideo` and its poster, for the tall lead card of wide screens. */
  cardVideoTall?: { src: string; poster: string };
  /** Optional film with sound, offered on the case page over the looping `cardVideo`. */
  film?: string;
  /** Invented client: never declared to search engines as a real organization. */
  fictional?: boolean;
  /** Canonical https URL of the live client site — a real outbound entity link. */
  liveUrl: string;
  /** On-page position label. */
  num: string;
}

export const CASE_STUDIES: CaseStudyMeta[] = [
  {
    slug: "plein-cintre",
    key: "project10",
    image: "/hero-slides/plein-cintre.webp",
    cardVideo: "/videos/plein-cintre-boucle.mp4",
    cardVideoTall: { src: "/videos/plein-cintre-boucle-debout.mp4", poster: "/hero-slides/plein-cintre-debout.webp" },
    film: "/videos/plein-cintre-film.mp4",
    fictional: true,
    liveUrl: "https://architecte.anthonyprofit.com",
    num: "01",
  },
  {
    slug: "oqoo-and-co",
    key: "project8",
    image: "/hero-slides/oqoo-consulting.webp",
    cardVideo: "/videos/oqoo-hero.mp4",
    liveUrl: "https://oqooandco.com",
    num: "02",
  },
  {
    slug: "adaly-yacht",
    key: "project9",
    image: "/hero-slides/adaly-yacht.webp",
    liveUrl: "https://adaly-yacht.com",
    num: "03",
  },
  {
    slug: "surly",
    key: "project1",
    image: "/hero-slides/surly-superman.webp",
    liveUrl: "https://surly.fr",
    num: "04",
  },
  {
    slug: "eden-rock-yacht-rental",
    key: "project5",
    image: "/hero-slides/eden-rock.webp",
    liveUrl: "https://edenrockyachtrental.com",
    num: "05",
  },
  {
    slug: "sun-beach-house",
    key: "project3",
    image: "/hero-slides/sunbeachhouse.webp",
    liveUrl: "https://www.sun-beach-house.com",
    num: "06",
  },
  {
    slug: "royal-yacht-international",
    key: "project4",
    image: "/hero-slides/royal-yacht.avif",
    liveUrl: "https://royalyachtinternational.com",
    num: "07",
  },
  {
    slug: "movida",
    key: "project2",
    image: "/hero-slides/movida-neon.webp",
    liveUrl: "https://movida.today",
    num: "08",
  },
  {
    slug: "alexalu",
    key: "project6",
    image: "/hero-slides/alexalu.webp",
    liveUrl: "https://alexalu.com",
    num: "09",
  },
  {
    slug: "ck-atelier",
    key: "project7",
    image: "/hero-slides/ck-atelier.webp",
    liveUrl: "https://www.ckatelier.com",
    num: "10",
  },
];

/** Locale-aware path to a case-study page. */
export const caseStudyPath = (slug: string, lang: Lang): string =>
  lang === "fr" ? `/projets/${slug}/` : `/en/work/${slug}/`;

export interface CaseStudySection {
  label: string;
  body: string;
}

export interface CaseStudy extends CaseStudyMeta {
  title: string;
  headline: string;
  subtitle: string;
  client: string;
  tag: string;
  metric: string;
  roleMeta: string;
  stack: string;
  sections: CaseStudySection[];
  /** Previous / next case in display order (for the bottom pager). */
  prev: CaseStudyMeta;
  next: CaseStudyMeta;
}

/**
 * Resolve a fully-populated case study (deep i18n fields + assets + pager) for a
 * given slug and locale. Returns null for an unknown slug.
 */
export function getCaseStudy(t: Translations, slug: string): CaseStudy | null {
  const index = CASE_STUDIES.findIndex((c) => c.slug === slug);
  if (index === -1) return null;
  const meta = CASE_STUDIES[index];
  // The i18n project dictionary is a flat string map; index it dynamically.
  const p = t.projects as Record<string, string>;
  const f = (suffix: string): string => p[`${meta.key}.${suffix}`];

  return {
    ...meta,
    title: f("title"),
    headline: f("headline"),
    subtitle: f("subtitle"),
    client: f("client"),
    tag: f("tag"),
    metric: f("metric"),
    roleMeta: f("role_meta"),
    stack: f("stack"),
    sections: [
      { label: f("context.label"), body: f("context") },
      { label: f("challenge.label"), body: f("challenge") },
      { label: f("role.label"), body: f("role") },
      { label: f("approach.label"), body: f("approach") },
      { label: f("result.label"), body: f("result") },
    ],
    prev: CASE_STUDIES[(index - 1 + CASE_STUDIES.length) % CASE_STUDIES.length],
    next: CASE_STUDIES[(index + 1) % CASE_STUDIES.length],
  };
}
