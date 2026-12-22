// Per-route SEO metadata, keyed by the page's OWN pathname.
//
// Single source of truth for two things that previously lived nowhere and so
// drifted into bugs:
//   1. Unique <title> + meta description per page (every page used to inherit
//      the site-wide homepage title/description).
//   2. The hreflang counterpart URL (`alt`). The old default just swapped the
//      `/en` prefix, which produced 404s for localized slugs — e.g.
//      `/a-propos/` → `/en/a-propos/` instead of `/en/about/`.
//
// `BaseLayout` looks a route up by `pathname`; anything not listed here (e.g.
// the 404 pages) falls back to the site-wide i18n defaults.

import type { Lang } from "./ui";
import { DELAY, LOWEST_PRICE, PRICE, STARTING_PRICE, formatPrice } from "~/lib/facts";
import type { ServiceId } from "~/lib/service-pages";

export interface RouteMeta {
  /** Counterpart-locale path — powers hreflang + the language switcher. */
  alt: string;
  /** Unique <title> for this page (also OG/Twitter title). */
  title: string;
  /** Unique meta description (also OG/Twitter description). */
  description: string;
  /** Short label for the breadcrumb trail. Omitted on the homepage. */
  crumb?: string;
  /** schema.org WebPage subtype emitted for this route. */
  pageType?: "AboutPage" | "ContactPage" | "CollectionPage" | "WebPage";
  /** Locale of the page (used for schema inLanguage / breadcrumb home label). */
  lang: Lang;
}

const SITE = "Anthony Profit";
// Lowest entry price, quoted in the home descriptions.
const LOWEST_FR = formatPrice(LOWEST_PRICE, "fr");
const LOWEST_EN = formatPrice(LOWEST_PRICE, "en");
// Starting price of one service, for its meta description.
const fr = (id: ServiceId): string => formatPrice(STARTING_PRICE[id] ?? 0, "fr");
const en = (id: ServiceId): string => formatPrice(STARTING_PRICE[id] ?? 0, "en");

export const routes: Record<string, RouteMeta> = {
  // ---- FR ----
  "/": {
    lang: "fr",
    alt: "/en/",
    pageType: "WebPage",
    title: `Freelance web à Nice : sites, IA, SEO & GEO | ${SITE}`,
    description:
      `Designer-développeur freelance à Nice : sites sur-mesure, outils et IA, SEO & GEO. Votre site trouvé sur Google et recommandé par ChatGPT. Dès ${LOWEST_FR}.`,
  },
  "/a-propos/": {
    lang: "fr",
    alt: "/en/about/",
    crumb: "À propos",
    pageType: "AboutPage",
    title: `À propos de moi | Anthony Profit, freelance web à Nice`,
    description:
      "Designer et développeur freelance sur la Côte d'Azur. Mon parcours, ma méthode design → code → SEO, et mes engagements pour des sites qui durent et se font trouver.",
  },
  "/projets/": {
    lang: "fr",
    alt: "/en/work/",
    crumb: "Projets",
    pageType: "CollectionPage",
    title: `Projets — études de cas web, design & SEO | Anthony Profit`,
    description:
      "Sélection de projets : Oqoo & Co, Adaly Yacht, Surly, Sun Beach House, Royal Yacht International, Eden Rock, Movida, AlexAlu, CK Atelier. Identité, développement sur-mesure et SEO/GEO. Des preuves, pas des promesses.",
  },
  "/contact/": {
    lang: "fr",
    alt: "/en/contact/",
    crumb: "Contact",
    pageType: "ContactPage",
    title: `Contact — discutons de votre projet web | Anthony Profit`,
    description:
      "Un projet de site sur-mesure, une refonte ou du SEO ? Écrivez-moi à anthony@anthonyprofit.com ou sur WhatsApp. Réponse sous 48 h ouvrées.",
  },
  "/mentions-legales/": {
    lang: "fr",
    alt: "/en/legal-notice/",
    crumb: "Mentions légales",
    pageType: "WebPage",
    title: `Mentions légales | Anthony Profit`,
    description:
      "Mentions légales du site anthonyprofit.com — éditeur, hébergement, propriété intellectuelle et responsabilité.",
  },
  "/confidentialite/": {
    lang: "fr",
    alt: "/en/privacy/",
    crumb: "Confidentialité",
    pageType: "WebPage",
    title: `Politique de confidentialité | Anthony Profit`,
    description:
      "Politique de confidentialité d'anthonyprofit.com — données collectées, finalités, base légale, durée de conservation et vos droits (RGPD).",
  },

  // ---- FR · blog ----
  "/blog/": {
    lang: "fr",
    alt: "/en/blog/",
    crumb: "Guides",
    pageType: "WebPage",
    title: `Guides SEO & GEO : Nice, Cannes, Monaco | Anthony Profit`,
    description:
      "Guides concrets sur le référencement local, le GEO (ChatGPT, Perplexity, AI Overviews) et ChatGPT Ads, pour les entreprises de Nice, Cannes et Monaco.",
  },

  // ---- FR · services ----
  "/services/": {
    lang: "fr",
    alt: "/en/services/",
    crumb: "Services",
    pageType: "WebPage",
    title: `Services — web, apps & IA, SEO & brand | Anthony Profit`,
    description:
      "Quatre services, un seul interlocuteur à Nice : site sur-mesure, outils, apps & IA, SEO & GEO (dont ChatGPT Ads) et identité de marque.",
  },
  "/creation-site-internet/": {
    lang: "fr",
    alt: "/en/web-development/",
    crumb: "Création de site internet",
    title: `Création de site internet sur-mesure à Nice | Anthony Profit`,
    description:
      `Création de site internet sur-mesure à Nice : recherche sur votre entreprise, direction artistique, design et animations, code rapide et bien référencé. Site une page dès ${fr("web")}.`,
  },
  "/seo-geo/": {
    lang: "fr",
    alt: "/en/seo-geo/",
    crumb: "SEO & GEO",
    title: `Référencement SEO, GEO & Ads à Nice | Anthony Profit`,
    description:
      `Référencement naturel à Nice : être trouvé sur Google et cité par ChatGPT. Audit de visibilité gratuit, mise en conformité dès ${fr("seo")}, suivi mensuel, Google Ads et ChatGPT Ads.`,
  },
  "/consultant-geo-nice/": {
    lang: "fr",
    alt: "/en/geo-consultant-nice/",
    crumb: "Consultant GEO à Nice",
    title: `Consultant GEO à Nice : être cité par ChatGPT | Anthony Profit`,
    description:
      `Consultant GEO à Nice : je fais citer votre entreprise par ChatGPT, Perplexity, Gemini, Copilot et les réponses IA de Google. Audit gratuit en ${DELAY.seoAudit.fr}.`,
  },
  "/optimisation-google-business-profile/": {
    lang: "fr",
    alt: "/en/google-business-profile-optimization/",
    crumb: "Optimisation de fiche Google Business Profile",
    title: `Optimisation fiche Google Business Profile (06) | Anthony Profit`,
    description:
      `Optimisation de fiche Google Business Profile (Google My Business) à Nice, Cannes, Antibes et Monaco : catégories, adresse, avis, Google Maps et IA. Audit gratuit en ${DELAY.seoAudit.fr}.`,
  },
  "/consultant-chatgpt-ads/": {
    lang: "fr",
    alt: "/en/chatgpt-ads-consultant/",
    crumb: "Consultant ChatGPT Ads",
    title: `Consultant ChatGPT Ads : publicité dans ChatGPT | Anthony Profit`,
    description:
      `Consultant ChatGPT Ads à Nice : je lance votre publicité dans ChatGPT en ${DELAY.chatgptAdsLaunch.fr} pour ${formatPrice(PRICE.chatgptAdsLaunch, "fr")}, puis ${formatPrice(PRICE.chatgptAdsMonthly, "fr")}/mois de suivi. Ciblage, annonces, suivi RGPD.`,
  },
  "/consultant-seo-monaco/": {
    lang: "fr",
    alt: "/en/seo-consultant-monaco/",
    crumb: "Consultant SEO & GEO à Monaco",
    title: `Consultant SEO & GEO à Monaco : Google et IA | Anthony Profit`,
    description:
      `Consultant SEO & GEO à Monaco : votre entreprise trouvée sur Google et citée par ChatGPT, en français et en anglais. Audit gratuit en ${DELAY.seoAudit.fr}.`,
  },
  "/creation-site-internet-monaco/": {
    lang: "fr",
    alt: "/en/web-design-monaco/",
    crumb: "Création de site sur-mesure à Monaco",
    title: `Création de site internet sur-mesure à Monaco | Anthony Profit`,
    description:
      `Création de site internet sur-mesure à Monaco : direction artistique, design et animations, site bilingue français et anglais, code rapide. Dès ${formatPrice(PRICE.webOnePage, "fr")}, identité de marque offerte.`,
  },
  "/identite-de-marque/": {
    lang: "fr",
    alt: "/en/brand-design/",
    crumb: "Identité de marque",
    title: `Identité visuelle & de marque à Nice | Anthony Profit`,
    description:
      `Identité visuelle à Nice : logo, charte, typographie et déclinaisons web, print et réseaux. Logo et mini-charte dès ${fr("brand")}, offerts avec votre site.`,
  },
  "/outils-applications-ia/": {
    lang: "fr",
    alt: "/en/apps-ai-tools/",
    crumb: "Outils, apps & IA",
    title: `Outils, applications & IA sur-mesure à Nice | Anthony Profit`,
    description:
      `Outils métier, apps web et mobiles, IA intégrée (Claude, OpenAI) et automatisations près de Nice. Premier outil dès ${fr("apps")}, livré en ${DELAY.appsStarter.fr}.`,
  },

  // ---- FR · études de cas ----
  "/projets/adaly-yacht/": {
    lang: "fr",
    alt: "/en/work/adaly-yacht/",
    crumb: "Adaly Yacht",
    title: `Adaly Yacht — gestion et vente de yachts | Étude de cas`,
    description:
      "Étude de cas Adaly Yacht : refonte Astro bilingue, catalogue de bateaux sur Sanity et suivi SEO/GEO pour une société de yachting entre Nice et Monaco.",
  },
  "/projets/plein-cintre/": {
    lang: "fr",
    alt: "/en/work/plein-cintre/",
    crumb: "Plein Cintre",
    title: `Plein Cintre — site 3D d'architecte d'intérieur | Étude de cas`,
    description:
      "Création libre pour un client fictif : le site 3D d'un architecte d'intérieur, à visiter pièce par pièce. Marque, modélisation Blender, three.js, son et développement.",
  },
  "/projets/oqoo-and-co/": {
    lang: "fr",
    alt: "/en/work/oqoo-and-co/",
    crumb: "Oqoo & Co",
    title: `Oqoo & Co — merchandising de marque | Étude de cas Astro & SEO`,
    description:
      "Étude de cas Oqoo & Co : direction artistique, site Astro en quatre langues, SEO/GEO et journal pour un groupe de merchandising basé en Suisse et en Belgique.",
  },
  "/projets/surly/": {
    lang: "fr",
    alt: "/en/work/surly/",
    crumb: "Surly",
    title: `Surly — marketplace banque & assurance | Étude de cas`,
    description:
      "Étude de cas Surly : marketplace banque & assurance co-fondée et développée sur React + Supabase. Architecture, full-stack et growth — 1 600 consultants, 8 entreprises clientes.",
  },
  "/projets/eden-rock-yacht-rental/": {
    lang: "fr",
    alt: "/en/work/eden-rock-yacht-rental/",
    crumb: "Eden Rock Yacht Rental",
    title: `Eden Rock Yacht Rental — identité & site | Étude de cas`,
    description:
      "Étude de cas Eden Rock Yacht Rental : étendre une marque hôtelière iconique de Saint-Barth au yachting. Identité, site WordPress et SEO pour une clientèle internationale.",
  },
  "/projets/sun-beach-house/": {
    lang: "fr",
    alt: "/en/work/sun-beach-house/",
    crumb: "Sun Beach House",
    title: `Sun Beach House — villas de luxe à Saint-Barth | Étude de cas`,
    description:
      "Étude de cas Sun Beach House : identité, site éditorial Next.js + Sanity et SEO/GEO pour une agence de villas de prestige à Saint-Barthélemy. Visible sur Google et dans les IA.",
  },
  "/projets/royal-yacht-international/": {
    lang: "fr",
    alt: "/en/work/royal-yacht-international/",
    crumb: "Royal Yacht International",
    title: `Royal Yacht International — courtier superyachts | Étude de cas`,
    description:
      "Étude de cas Royal Yacht International : refonte d'identité, site WordPress et SEO pour un courtier de superyachts à Monaco. Crédibilité et visibilité internationale.",
  },
  "/projets/movida/": {
    lang: "fr",
    alt: "/en/work/movida/",
    crumb: "Movida",
    title: `Movida — bar-restaurant à Nice | Étude de cas WordPress & SEO`,
    description:
      "Étude de cas Movida : site WordPress, maintenance et SEO local pour un bar-restaurant festif sur la Promenade des Anglais, à Nice. Un site que l'équipe fait vivre elle-même.",
  },
  "/projets/alexalu/": {
    lang: "fr",
    alt: "/en/work/alexalu/",
    crumb: "AlexAlu",
    title: `AlexAlu — menuiserie aluminium | Étude de cas Astro, SEA & SEO`,
    description:
      "Étude de cas AlexAlu : site sur-mesure en Astro, référencement payant, SEO et suivi pour un fabricant de menuiseries aluminium dans l'Oise. Des demandes de devis pilotées par les chiffres.",
  },  "/projets/ck-atelier/": {
    lang: "fr",
    alt: "/en/work/ck-atelier/",
    crumb: "CK Atelier",
    title: `CK Atelier — atelier de couture à Cannes | Étude de cas WordPress`,
    description:
      "Étude de cas CK Atelier : site vitrine et boutique WooCommerce pour un atelier de couture et de création à Cannes. Collection, kits, patrons, retouches et sur-mesure.",
  },


  // ---- EN ----
  "/en/": {
    lang: "en",
    alt: "/",
    pageType: "WebPage",
    title: `Web freelancer in Nice: sites, AI, SEO & GEO | ${SITE}`,
    description:
      `Freelance designer & developer in Nice: custom websites, tools and AI, SEO & GEO. Your site found on Google and recommended by ChatGPT. From ${LOWEST_EN}.`,
  },
  "/en/about/": {
    lang: "en",
    alt: "/a-propos/",
    crumb: "About",
    pageType: "AboutPage",
    title: `About me | Anthony Profit, freelance web in Nice`,
    description:
      "Freelance designer & developer on the French Riviera. My background, my design → code → SEO method, and how I build sites that last and get found.",
  },
  "/en/work/": {
    lang: "en",
    alt: "/projets/",
    crumb: "Work",
    pageType: "CollectionPage",
    title: `Work — web, design & SEO case studies | Anthony Profit`,
    description:
      "Selected projects: Oqoo & Co, Adaly Yacht, Surly, Sun Beach House, Royal Yacht International, Eden Rock, Movida, AlexAlu, CK Atelier. Identity, custom development and SEO/GEO. Proof, not promises.",
  },
  "/en/contact/": {
    lang: "en",
    alt: "/contact/",
    crumb: "Contact",
    pageType: "ContactPage",
    title: `Contact — let's talk about your web project | Anthony Profit`,
    description:
      "A custom website, a redesign or SEO work? Email anthony@anthonyprofit.com or reach me on WhatsApp. Reply within 48 business hours.",
  },
  "/en/legal-notice/": {
    lang: "en",
    alt: "/mentions-legales/",
    crumb: "Legal notice",
    pageType: "WebPage",
    title: `Legal notice | Anthony Profit`,
    description:
      "Legal notice for anthonyprofit.com — publisher, hosting, intellectual property and liability.",
  },
  "/en/privacy/": {
    lang: "en",
    alt: "/confidentialite/",
    crumb: "Privacy policy",
    pageType: "WebPage",
    title: `Privacy policy | Anthony Profit`,
    description:
      "Privacy policy for anthonyprofit.com — data collected, purposes, legal basis, retention and your rights (GDPR).",
  },

  // ---- EN · blog ----
  "/en/blog/": {
    lang: "en",
    alt: "/blog/",
    crumb: "Guides",
    pageType: "WebPage",
    title: `SEO & GEO guides: Nice, Cannes, Monaco | Anthony Profit`,
    description:
      "Practical guides on local SEO, GEO (ChatGPT, Perplexity, AI Overviews) and ChatGPT Ads for businesses in Nice, Cannes and Monaco on the French Riviera.",
  },

  // ---- EN · services ----
  "/en/services/": {
    lang: "en",
    alt: "/services/",
    crumb: "Services",
    pageType: "WebPage",
    title: `Services — web, apps & AI, SEO & brand | Anthony Profit`,
    description:
      "Four services, one point of contact in Nice: custom websites, tools, apps & AI, SEO & GEO (incl. ChatGPT Ads) and brand identity.",
  },
  "/en/web-development/": {
    lang: "en",
    alt: "/creation-site-internet/",
    crumb: "Web development",
    title: `Custom web design & development in Nice | Anthony Profit`,
    description:
      `Custom website design near Nice: research on your business, art direction, design and animation, fast search-ready code. One-page site from ${en("web")}.`,
  },
  "/en/seo-geo/": {
    lang: "en",
    alt: "/seo-geo/",
    crumb: "SEO & GEO",
    title: `SEO, GEO & ChatGPT Ads consultant in Nice | Anthony Profit`,
    description:
      `SEO and GEO near Nice: get found on Google and cited by ChatGPT. Free visibility audit, compliance fix from ${en("seo")}, monthly follow-up, Google Ads and ChatGPT Ads.`,
  },
  "/en/geo-consultant-nice/": {
    lang: "en",
    alt: "/consultant-geo-nice/",
    crumb: "GEO consultant in Nice",
    title: `GEO consultant in Nice: get cited by ChatGPT | Anthony Profit`,
    description:
      `GEO consultant in Nice: I get your business cited by ChatGPT, Perplexity, Gemini, Copilot and Google's AI answers. Free audit in ${DELAY.seoAudit.en}.`,
  },
  "/en/google-business-profile-optimization/": {
    lang: "en",
    alt: "/optimisation-google-business-profile/",
    crumb: "Google Business Profile optimization",
    title: `Google Business Profile optimization, Riviera | Anthony Profit`,
    description:
      `Google Business Profile (Google My Business) optimization in Nice, Cannes, Antibes and Monaco: categories, address, reviews, Google Maps and AI. Free audit in ${DELAY.seoAudit.en}.`,
  },
  "/en/chatgpt-ads-consultant/": {
    lang: "en",
    alt: "/consultant-chatgpt-ads/",
    crumb: "ChatGPT Ads consultant",
    title: `ChatGPT Ads consultant: advertising in ChatGPT | Anthony Profit`,
    description:
      `ChatGPT Ads consultant in Nice: I launch your ChatGPT ads in ${DELAY.chatgptAdsLaunch.en} for ${formatPrice(PRICE.chatgptAdsLaunch, "en")}, then ${formatPrice(PRICE.chatgptAdsMonthly, "en")}/month of management. Targeting, ads, GDPR tracking.`,
  },
  "/en/seo-consultant-monaco/": {
    lang: "en",
    alt: "/consultant-seo-monaco/",
    crumb: "SEO & GEO consultant in Monaco",
    title: `SEO & GEO consultant in Monaco: Google and AI | Anthony Profit`,
    description:
      `SEO & GEO consultant in Monaco: get your business found on Google and cited by ChatGPT, in English and French. Free audit in ${DELAY.seoAudit.en}.`,
  },
  "/en/web-design-monaco/": {
    lang: "en",
    alt: "/creation-site-internet-monaco/",
    crumb: "Custom web design in Monaco",
    title: `Custom web design in Monaco | Anthony Profit`,
    description:
      `Custom web design in Monaco: art direction, design and animation, a bilingual English and French site, fast code. From ${formatPrice(PRICE.webOnePage, "en")}, brand identity included.`,
  },
  "/en/brand-design/": {
    lang: "en",
    alt: "/identite-de-marque/",
    crumb: "Brand identity",
    title: `Brand identity & visual design in Nice | Anthony Profit`,
    description:
      `Brand identity on the French Riviera: logo, style guide, typography and web, print and social applications. Logo and mini guide from ${en("brand")}, free with your website.`,
  },
  "/en/apps-ai-tools/": {
    lang: "en",
    alt: "/outils-applications-ia/",
    crumb: "Tools, apps & AI",
    title: `Custom tools, apps & AI development | Anthony Profit`,
    description:
      `Business tools, web and mobile apps, built-in AI (Claude, OpenAI) and automations near Nice. First tool from ${en("apps")}, delivered in ${DELAY.appsStarter.en}.`,
  },

  // ---- EN · case studies ----
  "/en/work/surly/": {
    lang: "en",
    alt: "/projets/surly/",
    crumb: "Surly",
    title: `Surly — banking & insurance marketplace | Case study`,
    description:
      "Surly case study: a banking & insurance marketplace co-founded and built on React + Supabase. Architecture, full-stack and growth — 1,600 consultants, 8 enterprise clients.",
  },
  "/en/work/eden-rock-yacht-rental/": {
    lang: "en",
    alt: "/projets/eden-rock-yacht-rental/",
    crumb: "Eden Rock Yacht Rental",
    title: `Eden Rock Yacht Rental — identity & site | Case study`,
    description:
      "Eden Rock Yacht Rental case study: extending an iconic St Barth hospitality brand into yachting. Identity, WordPress site and SEO for an international clientele.",
  },
  "/en/work/sun-beach-house/": {
    lang: "en",
    alt: "/projets/sun-beach-house/",
    crumb: "Sun Beach House",
    title: `Sun Beach House — luxury villas in St Barth | Case study`,
    description:
      "Sun Beach House case study: identity, an editorial Next.js + Sanity site and SEO/GEO for a prestige villa agency in Saint Barthélemy. Visible on Google and in AI answers.",
  },
  "/en/work/royal-yacht-international/": {
    lang: "en",
    alt: "/projets/royal-yacht-international/",
    crumb: "Royal Yacht International",
    title: `Royal Yacht International — superyacht broker | Case study`,
    description:
      "Royal Yacht International case study: brand redesign, WordPress site and SEO for a Monaco superyacht broker. Credibility and international visibility.",
  },
  "/en/work/movida/": {
    lang: "en",
    alt: "/projets/movida/",
    crumb: "Movida",
    title: `Movida — bar-restaurant in Nice | WordPress & SEO case study`,
    description:
      "Movida case study: WordPress site, maintenance and local SEO for a festive bar-restaurant on the Promenade des Anglais in Nice. A site the team runs itself.",
  },
  "/en/work/adaly-yacht/": {
    lang: "en",
    alt: "/projets/adaly-yacht/",
    crumb: "Adaly Yacht",
    title: `Adaly Yacht — yacht management & brokerage | Case study`,
    description:
      "Adaly Yacht case study: bilingual Astro redesign, a Sanity-run boat listing and long-term SEO/GEO for a yachting company between Nice and Monaco.",
  },
  "/en/work/plein-cintre/": {
    lang: "en",
    alt: "/projets/plein-cintre/",
    crumb: "Plein Cintre",
    title: `Plein Cintre — 3D website for an interior architect | Case study`,
    description:
      "A concept for a fictional client: an interior architect's 3D website you walk through, room by room. Brand, Blender modelling, three.js, sound and development.",
  },
  "/en/work/oqoo-and-co/": {
    lang: "en",
    alt: "/projets/oqoo-and-co/",
    crumb: "Oqoo & Co",
    title: `Oqoo & Co — brand merchandise | Astro & SEO case study`,
    description:
      "Oqoo & Co case study: art direction, a four-language Astro flagship site, SEO/GEO and a journal for a brand merchandise group based in Switzerland and Belgium.",
  },
  "/en/work/alexalu/": {
    lang: "en",
    alt: "/projets/alexalu/",
    crumb: "AlexAlu",
    title: `AlexAlu — aluminium joinery | Astro, paid search & SEO case study`,
    description:
      "AlexAlu case study: custom Astro site, paid search, SEO and tracking for an aluminium joinery manufacturer north of Paris. Quote requests steered by the numbers.",
  },  "/en/work/ck-atelier/": {
    lang: "en",
    alt: "/projets/ck-atelier/",
    crumb: "CK Atelier",
    title: `CK Atelier — sewing workshop in Cannes | WordPress case study`,
    description:
      "CK Atelier case study: showcase site and WooCommerce shop for a sewing and design workshop in Cannes. Collection, kits, patterns, alterations and made-to-measure.",
  },

};

export const getRoute = (pathname: string): RouteMeta | undefined =>
  routes[pathname];
