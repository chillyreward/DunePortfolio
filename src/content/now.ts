import { NowItem, NowItemSchema } from './schema';

// What Lenny is building right now. Plain facts only; no dates or numbers that aren't confirmed.
// Client names stay out until the client agrees to be named.
export const nowContent = {
  heading: 'Currently building',
  lead: 'Work in progress, updated as it ships.',
};

const rawNow: NowItem[] = [
  {
    id: 'saka-android',
    title: 'Saka for Android',
    kind: 'Own product',
    summary:
      "A small Android app for Saka, about 1–2 MB, sharing one database with the website so it works on phones with little storage. Saka is in a soft launch, onboarding professionals first.",
    status: 'In build',
    href: 'https://sakahapa.app',
    linkLabel: 'sakahapa.app',
  },
  {
    id: 'akibora',
    title: 'Akibora (formerly SmartChama)',
    kind: 'Own product',
    summary:
      'Renaming and redesigning SmartChama from the ground up, web and mobile, and moving both onto one shared database so every button works the same everywhere.',
    status: 'Redesign in progress',
    href: null,
    linkLabel: null,
  },
  {
    id: 'property-platform',
    title: 'Property advisory web app',
    kind: 'Client work',
    summary:
      'A web app for a Kenyan property advisory: listings with filters and a mortgage calculator, an admin with an AI lead qualifier that drafts WhatsApp replies, and a client portal for holdings, payment schedules and documents.',
    status: 'In build',
    href: null,
    linkLabel: null,
  },
  {
    id: 'interior-design-tool',
    title: '3D interior design tool',
    kind: 'Client work',
    summary:
      'A browser tool for interior designers: draw a floor plan to the millimetre, walk through it in 3D, place cabinets that resize, and export drawings, electrical layouts and cut lists, with AI for layouts and renders.',
    status: 'Early stage',
    href: null,
    linkLabel: null,
  },
];

export const nowItems: NowItem[] = rawNow.map((n) => NowItemSchema.parse(n));
