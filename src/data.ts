/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppItem, DesignColor, DesignTypo } from "./types";

export const APPS_DATA: AppItem[] = [
  {
    id: "tararide",
    name: "TaraRide",
    category: "CIVIC / LTO TRACKING",
    status: "LIVE",
    description: "Track Land Transportation Office (LTO) license plate production, registration progress, and document statuses in one unified Filipino-optimized tracker.",
    url: "https://tararide.vercel.app",
    releaseDate: "June 2026",
    technologies: ["React", "Vite", "Tailwind CSS", "LTO Registry Scraper"]
  },
  {
    id: "sarisari-ledger",
    name: "SariSari Ledger",
    category: "FINANCE / BOOKKEEPING",
    status: "COMING SOON",
    description: "A secure, offline-first ledger for Philippine sari-sari store owners to log 'utang' (credits) and tally daily sari-sari sales without cellular data.",
    technologies: ["React", "IndexedDB Offline", "Progressive Web App"]
  },
  {
    id: "bahawatch",
    name: "BahaWatch",
    category: "COMMUNITY / DISASTER",
    status: "COMING SOON",
    description: "Hyper-local flood levels and neighborhood rain advisory reports crowdsourced by commuters on major Metro Manila thoroughfares (EDSA, Taft, Shaw).",
    technologies: ["Mapbox GL", "WebSockets Realtime", "Geolocation API"]
  },
  {
    id: "ligtaskit",
    name: "LigtasKit",
    category: "HEALTH / EMERGENCY",
    status: "COMING SOON",
    description: "Typhoon and earthquake readiness handbook and custom gear planner preloaded with active emergency desk numbers for over 150 NCR barangays.",
    technologies: ["Local Storage PDF", "PWA Checklist", "Call Protocol Handler"]
  }
];

export const DESIGN_COLORS: DesignColor[] = [
  {
    name: "Warm Cream",
    slug: "brand-cream",
    hex: "#F5F3EE",
    role: "Primary background canvas. Recreates physical design journal feel."
  },
  {
    name: "Near Black",
    slug: "brand-dark",
    hex: "#0D0D0B",
    role: "Display text, heavy overlines, hairline separators, and primary button fills."
  },
  {
    name: "Deep Slate-Teal",
    slug: "brand-teal",
    hex: "#2D4A5A",
    role: "Humanist body prose, supporting tags, active indicator fills, and subtitle overlines."
  },
  {
    name: "Soft Lavender",
    slug: "brand-lavender",
    hex: "#C8CEE0",
    role: "Decorative watermarks, layered italic typography, and subtle layout guidelines."
  }
];

export const DESIGN_TYPOGRAPHY: DesignTypo[] = [
  {
    level: "Display Title (H1)",
    fontFamily: "Cormorant Garamond (Serif)",
    size: "3.5rem - 4.25rem",
    weight: "Light (300) / Regular (400)",
    useCase: "Hero showcase heading 'Apps For Everyone' and branding headers."
  },
  {
    level: "Section Title (H2)",
    fontFamily: "Cormorant Garamond (Serif)",
    size: "2.25rem",
    weight: "Regular (400) / Medium (500)",
    useCase: "Grid module titles, sidebar panels, and interactive details headings."
  },
  {
    level: "Card Header (H3)",
    fontFamily: "Cormorant Garamond (Serif)",
    size: "1.75rem",
    weight: "SemiBold (600)",
    useCase: "Individual web application card names."
  },
  {
    level: "Tracking Label (Overline)",
    fontFamily: "DM Sans (Sans-serif)",
    size: "0.75rem (12px)",
    weight: "Medium (500) with tracking-widest (0.2em)",
    useCase: "Locations, release status overlines, active timestamps, and categories."
  },
  {
    level: "Journal Prose (Body)",
    fontFamily: "DM Sans (Sans-serif)",
    size: "0.925rem (15px)",
    weight: "Regular (400) / Line height 1.6",
    useCase: "App descriptions, explanatory modals, and persistent notifications."
  }
];

export const GENERAL_SPECS = {
  appName: "Casin Works — Apps For Everyone",
  developerName: "C.J. Casin",
  location: "Mandaluyong, Philippines",
  missionStatement: "Designing lightweight, high-utility, and privacy-first software tools for everyday Filipinos. Free of cost, free of tracking.",
  hostingHint: "All applications in this hub run in micro-containers or static servers on isolated domains. This dashboard serves as a luxury directory to unify access.",
  securityStatement: "Cryptographic sandbox: your credentials and sessions are hashed and kept locally in your context. No passwords, trackers, or cookies are ever forwarded to any remote cloud endpoint."
};
