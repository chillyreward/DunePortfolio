import { Project, ProjectSchema } from './schema';
import { img } from './image';

const rawProjects: Project[] = [
  {
    slug: 'smart-chama', // URL kept from the SmartChama days
    title: 'Akibora',
    tagline: 'Savings group software for Kenya, formerly SmartChama. Every shilling your chama saves, kept in the open.',
    type: 'product',
    role: null, // TODO(lenny): confirm exact role
    credit: "Built by my team and me; now part of NeuroGrowth's product line.", // Confirmed by Lenny 2026-10-04
    year: 2026, // TODO(lenny): confirm project inception year if earlier
    liveUrl: 'https://www.smartchama.tech', // Serves Akibora (checked 2026-11-26)
    repoUrl: 'https://github.com/chillyreward/SmartChama',
    summary:
      'Chama software that collects contributions over M-Pesa, runs the merry-go-round, welfare fund, loans and withdrawals in the open, and turns on-time saving into a downloadable credit passport. Won the Red, White & Build hackathon as SmartChama.',
    highlights: [
      'Members pay contributions with an M-Pesa prompt; every payment lands in a record the whole group can see',
      'Merry-go-round, welfare fund, loans and withdrawals, with a member vote before money leaves',
      'Trust score from on-time payments, downloadable as a credit passport',
      'Web app, Android app and a USSD menu for basic phones, all on one shared database',
      'Sign-up checks email with a 6-digit code; sign-in by password, email code or Google',
    ],
    // Paragraphs 1–2 approved by Lenny 2026-10-04; paragraph 3 from the Nov 2026 relaunch (Lenny confirmed done 2026-11-26).
    story: [
      "Chamas run on trust, but most still track contributions, loans and Merry-Go-Round turns in notebooks and WhatsApp threads, so it's hard for members to see where the money is. My team and I built SmartChama to make that automatic and visible: M-Pesa contributions are tracked as they come in, internal loans and rotation schedules are managed in one place, and a Solidity smart-contract layer records the group's rules so no single person can quietly change them.",
      "The hardest part was the M-Pesa integration. The API is difficult to work with, but we got it working: members now pay with an M-Pesa STK push, and their contributions show up in the group's records as they happen.",
      "After the hackathon we turned it into a real product and renamed it Akibora. I rebuilt the web and Android apps from scratch, keeping the green brand and the original wallet logo, moved both onto one shared database, and locked it down so money only moves through checked server functions. In December I added 6-digit email codes for sign-up, sign-in and password resets, a clearer sign-up order, and illustrations of chama life across the website and app. It's in early access: automatic M-Pesa payouts and SmartGrow, for investing idle group money, aren't open yet.",
    ],
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Supabase (Postgres, Auth, Storage, Realtime)',
      'M-Pesa Daraja',
      'Expo (Android app)',
      'Resend',
      'Solidity',
      'Vercel',
    ],
    team: ['Lenny Kidavi', 'Rachael', 'Shilla', 'Nanjoli'],
    cover: img('/images/projects/smart-chama/cover.webp', 'Akibora homepage: Every shilling your chama saves, kept in the open'),
    gallery: [
      img('/images/projects/smart-chama/capture-desktop.webp', 'Akibora homepage on desktop, with an example merry-go-round round'),
      img('/images/projects/smart-chama/capture-mobile.webp', 'Akibora homepage on a phone'),
      img('/images/projects/smart-chama/capture-desktop-full.webp', 'Akibora full homepage: how chamas work, where the money goes, credit passport and pricing'),
    ],
    featured: true,
    publish: true,
    permission: true,
  },
  {
    slug: 'saka',
    title: 'Saka',
    tagline: 'Find trusted local professionals and businesses near you, starting in Nairobi.',
    type: 'product',
    role: 'Main founder and full-stack developer', // Wording confirmed by Lenny 2026-10-04
    year: 2025, // TODO(lenny): confirm start year
    liveUrl: 'https://sakahapa.app', // Domain bought and connected Nov 2026
    repoUrl: null, // Private repository
    summary:
      'Inquiry-first marketplace connecting Nairobi customers with verified tradespeople, service providers and businesses, with zero commission and direct M-Pesa payments.',
    highlights: [
      'Verified professionals and businesses, checked by an admin before they appear',
      'Inquiry-first flow: chat, get a quote, accept it, pay the provider directly with M-Pesa',
      'Zero commission, and no invented reviews or counts: ratings come only from real completed jobs',
      'Lightweight Android app (about 1–2 MB) on the same database as the website',
      'The whole site in English, Kiswahili and Gĩkũyũ (beta)',
      'Sign in with a 6-digit email code, a password or Google',
    ],
    // Paragraphs 1–2 approved by Lenny 2026-10-04; paragraph 3 from Nov 2026 updates (DB rebuild, soft launch, Android app).
    story: [
      "Finding a plumber, electrician, salon or mechanic you can trust in Nairobi usually means asking around. Saka is a marketplace for finding verified local professionals and businesses near you, starting in Nairobi. It's inquiry-first: you message a provider directly, agree on the job, and pay them straight through M-Pesa. Saka takes no commission. I'm the main founder, and we're a team of five.",
      "The hardest part is finding the right people: identifying skilled providers and checking them before we approve them on Saka, because the marketplace is only as good as the people listed on it.",
      "In November 2026 I rebuilt the database from scratch so the trust rules live in Postgres itself: nobody can verify themselves or edit their own ratings, and a job can only be reviewed after it's done. We moved to free OpenStreetMap maps, connected sakahapa.app, and started a soft launch that onboards professionals first. I'm now building the Android app, a tiny shell around the website so it fits on phones with little storage.",
      "Then came a big week of features: the whole site in Kiswahili and Gĩkũyũ, sign-in with 6-digit email codes or Google, 26 more everyday trades plus bakeries, home help and pets, before-and-after photos on a pro's work, working hours with a 'working right now?' status, and a 'What is this page?' guide on every dashboard page.",
    ],
    stack: [
      'Next.js 14',
      'TypeScript',
      'Supabase (Postgres, PostGIS, RLS, Realtime)',
      'Cloudinary',
      'MapLibre + OpenFreeMap',
      'Zustand',
      'TanStack Query',
      'next-pwa',
      'Web Push',
      'Upstash Redis',
      'Android (Trusted Web Activity)',
      'Vercel',
    ],
    team: ['Lenny Kidavi', 'Sally Wambui', 'Trevor', 'Gabriel', 'Neville'],
    cover: img('/images/projects/saka/cover.webp', 'Saka homepage: Find someone good, close to home'),
    gallery: [
      img('/images/projects/saka/capture-desktop.webp', 'Saka homepage on desktop, with search by service and estate'),
      img('/images/projects/saka/capture-mobile.webp', 'Saka homepage on a phone'),
      img('/images/projects/saka/capture-desktop-full.webp', 'Saka full homepage: how it works, joining as a pro, and what Saka promises'),
    ],
    featured: true,
    publish: true,
    permission: true,
  },
  {
    slug: 'dogear',
    title: 'Dogear',
    tagline: 'Leave a Spotify playlist, come back, and pick up on the same song at the same second.',
    type: 'experiment',
    role: 'Designer and developer',
    year: 2026,
    liveUrl: 'https://dogear-nine.vercel.app',
    repoUrl: null, // Private repository
    summary:
      'A companion app for Spotify that shuffles each playlist once, remembers exactly where you stopped, and resumes there, with listening insights and skip tracking.',
    highlights: [
      "Fixed shuffle per playlist that spreads each artist's songs out evenly",
      'Bookmarks your track and second; resumes there even after you switch playlists',
      'Listening insights: hours listened, top tracks and artists, recent history',
      'Spots songs you keep skipping and offers to move them to the end',
      'Installable on your phone as an app',
    ],
    story: [
      "Spotify forgets where you were. Switch to another playlist and come back, and it throws away your shuffle and starts a new one, so on a big playlist you keep hearing the same popular songs and never reach the rest. I built Dogear to fix that for myself: it shuffles each playlist once, writes that order into a private copy of the playlist, and keeps a bookmark of the exact song and second you stopped at.",
      "The interesting parts were under the hood. The shuffle is seeded, so it's reproducible and testable, and it spreads artists out evenly. A background poller checks what's playing every 20 seconds to move the bookmark forward, and Postgres row locks make sure two pollers never handle the same person at once. Spotify's player API doesn't update instantly, so resuming double-checks the track before it plays. Refresh tokens are encrypted, and every table sits behind row-level security.",
      "Spotify only allows apps in development mode to have five users, so Dogear is a personal tool for me and a few friends for now.",
    ],
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Supabase (Postgres, Cron)', 'Spotify Web API', 'Vitest', 'Vercel'],
    team: null,
    cover: img('/images/projects/dogear/cover.webp', 'Dogear landing page: Leave the playlist. Keep your place.'),
    gallery: [
      img('/images/projects/dogear/capture-desktop.webp', 'Dogear landing page on desktop, with the progress strip showing the bookmark'),
      img('/images/projects/dogear/capture-mobile.webp', 'Dogear landing page on a phone'),
    ],
    featured: true,
    publish: true,
    permission: true,
  },
  {
    slug: 'idea-quest',
    title: 'Idea Quest',
    tagline: 'A story game that walks teen squads through an AI pitchathon, from first prompt to final pitch.',
    type: 'experiment',
    role: 'Designer and developer',
    year: 2026,
    liveUrl: 'https://idea-quest-ruddy.vercel.app',
    repoUrl: null, // Private repository
    summary:
      'Event-day web app for the Youth AI & Innovation Pitchathon in Mombasa: an original adventure with Kenyan heroes, six missions with short games, and a host dashboard that tracks every squad live.',
    highlights: [
      'An original story: seven Kenyan heroes against Static, told in comic panels',
      'Six missions with short games on checking AI, spotting problems, prompting and pitching',
      'Built for squads of 4–5 sharing one laptop: big tap targets, readable from a metre away',
      'Works offline once loaded, because venue Wi-Fi may fail',
      'Host HQ: the organiser signs in with her own code and tracks and awards squads live',
    ],
    story: [
      "Idea Quest was the event-day app for the Youth AI & Innovation Pitchathon in Mombasa on 1 December 2026, for teenage beginners working in squads around one shared laptop. Instead of a slide of instructions, each squad plays through an original adventure: seven heroes against a villain called Static, six gems to win, and a short game at each mission that teaches a real skill, like checking what an AI says or writing a better prompt.",
      "It had to survive a real venue: weak Wi-Fi, borrowed laptops and a room full of 13 to 17 year olds. So progress saves on each laptop and the app works offline once loaded. Nothing personal is stored about the kids, just a squad name and first names. The host gets her own sign-in code and a live dashboard to see where every squad is and award gems.",
    ],
    stack: ['Vite', 'React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Zustand', 'Supabase (Realtime)', 'PWA', 'Vercel'],
    team: null,
    cover: img('/images/projects/idea-quest/cover.webp', 'Idea Quest home screen: Six gems. One squad. Beat Static!'),
    gallery: [
      img('/images/projects/idea-quest/capture-desktop.webp', 'Idea Quest home screen on a laptop, with the seven heroes on the beach'),
      img('/images/projects/idea-quest/capture-mobile.webp', 'Idea Quest home screen on a phone'),
    ],
    featured: false,
    publish: true,
    permission: true,
  },
  {
    slug: 'gikuyu-translator',
    title: 'Gikuyu Translator',
    tagline: 'AI translation from English and Kiswahili into Gikuyu.',
    type: 'experiment',
    role: 'Full-stack developer', // Confirmed by Lenny 2026-10-04
    credit: "Built by my team and me; now part of NeuroGrowth's product line.", // Confirmed by Lenny 2026-10-04
    year: 2026, // Confirmed by Lenny 2026-10-04
    liveUrl: 'https://gikuyu-translate.vercel.app',
    repoUrl: 'https://github.com/chillyreward/New-translator',
    summary:
      // From the live site (gikuyu-translate.vercel.app), checked 2026-10-04.
      'AI translation from English and Kiswahili into Gikuyu, designed for learners, families and communities preserving the language.',
    highlights: [
      'Bilingual source translation into Gikuyu',
      'Phrasebook and translation history',
      'Spoken Gikuyu output (text-to-speech)', // Live: confirmed by Lenny 2026-10-04
    ],
    // Story approved by Lenny 2026-10-04.
    story: [
      "Gikuyu Translator translates English and Kiswahili into Gikuyu, and it's designed for learners, families and communities preserving the language. Translation runs on the Gemini API, and ElevenLabs reads the result aloud so you can hear how it sounds. A phrasebook and history keep useful translations close at hand. My team and I built it, and it's now part of NeuroGrowth's product line.",
      "The hardest part was finding the right API: one that could actually handle Gikuyu well enough to be useful.",
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini API', 'ElevenLabs API'], // Engine and live TTS confirmed by Lenny 2026-10-04
    team: null,
    cover: img('/images/projects/gikuyu-translator/cover.webp', 'Gikuyu Translator AI translation interface'),
    gallery: [
      img('/images/projects/gikuyu-translator/capture-desktop.webp', 'Gikuyu Translator desktop screen'),
      img('/images/projects/gikuyu-translator/capture-mobile.webp', 'Gikuyu Translator mobile view'),
      img('/images/projects/gikuyu-translator/capture-desktop-full.webp', 'Gikuyu Translator full landing page'),
    ],
    featured: false,
    publish: true,
    permission: true,
  },
  {
    slug: 'neuro-growth',
    title: 'NeuroGrowth',
    tagline: 'AI engineering studio in Nairobi.', // Lenny, PROMPT 13 reference facts
    type: 'client', // Confirmed by Lenny 2026-10-04
    role: 'Marketing Engineering', // Confirmed by Lenny 2026-10-04
    contributions: ['Led the full website upgrade'], // Confirmed by Lenny 2026-10-04
    year: 2026, // Confirmed by Lenny 2026-10-04
    liveUrl: 'https://www.neurogrowthtech.com', // Confirmed by Lenny 2026-09-27
    repoUrl: 'https://github.com/Neuro-growth/neurogrowthwebsite', // Lenny, PROMPT 13 reference facts
    summary:
      'AI engineering studio in Nairobi building automation, chatbots and prediction systems for African businesses.', // Lenny, PROMPT 13 reference facts
    highlights: [],
    // Story approved by Lenny 2026-10-04.
    story: [
      "NeuroGrowth Tech is an AI engineering studio in Nairobi that builds automation, chatbots and prediction systems for African businesses. I'm on the team in Marketing Engineering, and I led the full upgrade of the company website.",
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'], // Confirmed by Lenny 2026-10-04
    team: null,
    cover: img('/images/projects/neuro-growth/cover.webp', 'NeuroGrowth Tech homepage: Intelligent systems for ambitious African businesses'), // Lenny's own screenshot from _inbox
    gallery: [],
    featured: true, // Confirmed by Lenny 2026-10-04
    publish: true, // Confirmed by Lenny 2026-10-04: show now, even before the screenshot
    permission: true, // Confirmed by Lenny 2026-10-04
  },
  {
    slug: 'allenet-bakers',
    title: 'Allenet Bakers',
    tagline: 'Custom cakes in Ongata Rongai: browse, see real prices, build your cake, order on WhatsApp.',
    type: 'client',
    role: 'Brand and web designer, developer',
    contributions: [
      'Redrew the logo and built the brand system around it',
      'Designed and built the website from scratch',
      'Turned the owner\'s per-kg prices into a price list, a cake builder and a printable price sheet',
    ],
    year: 2026,
    liveUrl: 'https://allenetbakers.vercel.app', // TODO(lenny): switch to https://allenetbakers.com once the domain is connected in Vercel
    repoUrl: null, // Private repository
    summary:
      'A full rebrand and website for a family custom-cake bakery: a gallery of real cakes, an honest price list, and a cake builder that sends the order straight to WhatsApp.',
    highlights: [
      'Cake builder with a live price estimate and a drawing of the cake that builds itself as you choose',
      'Price list from the owner\'s own per-kg prices, also exported as a WhatsApp image and a PDF',
      'Gallery of real cakes from the bakery, grouped by occasion',
      'Orders go to the bakery\'s WhatsApp as a ready-written message with an order reference',
      'Fully static: no database, no login, nothing to maintain',
    ],
    story: [
      "Allenet Bakers is my mum's custom-cake bakery in Ongata Rongai. Almost every order came through WhatsApp and word of mouth, the social pages were out of date, and customers had to ask for every price. I did the whole rebrand: redrew the logo of the lady holding a cake, built a blush-and-chocolate brand around it, and designed and built the website.",
      "The site does three things well. It shows real cakes she has baked, it shows real prices, and it lets you build your cake step by step (flavour, size, finish, extras) while a drawing of the cake builds itself and the estimate adds up. When you're happy, the order opens in WhatsApp, already written out, with a reference number.",
      "My first version had a database and an admin inbox. I threw it away, because orders already live in WhatsApp and a small bakery shouldn't have to run a backend. The new site is completely static, and every price lives in one file, so changing a price updates the price list, the builder and the FAQ at once.",
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Vitest', 'Playwright', 'Vercel'],
    team: null,
    cover: img('/images/projects/allenet-bakers/cover.webp', 'Allenet Bakers homepage: Cakes baked for the days you\'ll remember'),
    gallery: [
      img('/images/projects/allenet-bakers/order-desktop.webp', 'Allenet Bakers cake builder: choose a flavour, with a live estimate and the cake drawing'),
      img('/images/projects/allenet-bakers/capture-mobile.webp', 'Allenet Bakers homepage on a phone'),
      img('/images/projects/allenet-bakers/prices-desktop.webp', 'Allenet Bakers price list'),
      img('/images/projects/allenet-bakers/capture-desktop-full.webp', 'Allenet Bakers full homepage, with real cakes from the kitchen'),
    ],
    featured: true,
    publish: true,
    permission: true, // Lenny's mother's bakery; Lenny asked for it to be added 2026-11-26
  },
  {
    slug: 'oppolia',
    title: 'Oppolia Woodworths Kenya',
    tagline: 'Luxury fitted cabinetry and interior architecture website.',
    type: 'client',
    role: 'Full-stack developer', // Confirmed by Lenny 2026-10-04
    year: 2026, // Confirmed by Lenny 2026-10-04
    liveUrl: 'https://www.oppoliakenya.co.ke',
    repoUrl: null, // Client proprietary
    summary:
      'High-end brand and showcase website for Oppolia Woodworths Kenya, displaying custom luxury cabinetry, wardrobes, and architectural interior fittings.',
    highlights: [
      'Luxury architectural showcase with high-resolution interior galleries',
      'Consultation scheduling and quote request inquiry pipeline',
      'Mobile-responsive Italian-inspired design aesthetic',
    ],
    // Story approved by Lenny 2026-10-04.
    story: [
      'Oppolia Woodworths Kenya makes luxury fitted cabinetry, wardrobes and interiors. I built their website as a full-stack developer: a showcase for their kitchens and interior work, with clear ways to start a project. Visitors can request a free quote, talk to a designer, or message the team on WhatsApp.',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'TypeScript'], // Confirmed by Lenny 2026-09-27
    team: null,
    cover: img('/images/projects/oppolia/cover.webp', 'Oppolia Woodworths Kenya hero presentation'),
    gallery: [
      img('/images/projects/oppolia/capture-desktop.webp', 'Oppolia desktop portfolio showcase'),
      img('/images/projects/oppolia/capture-mobile.webp', 'Oppolia mobile responsive view'),
      img('/images/projects/oppolia/capture-desktop-full.webp', 'Oppolia full website landing page'),
    ],
    featured: true,
    publish: true,
    permission: true, // Confirmed by Lenny 2026-09-27
  },
  {
    slug: 'sucre-bushworks',
    title: 'Sucre Bushworks',
    tagline: 'Kenyan camping gear, campsite directory, and wilderness expeditions.',
    type: 'client',
    role: 'Full-stack developer', // Confirmed by Lenny 2026-10-04
    year: 2026, // Confirmed by Lenny 2026-10-04
    liveUrl: 'https://sucre-bushworks.vercel.app',
    repoUrl: null, // Client repository
    summary:
      'Camping gear, Kenyan campsites and guided trips, with a WhatsApp inquiry basket.',
    highlights: [
      'Campsite exploration and camping gear catalogue',
      'Direct WhatsApp inquiry basket for trip planning and gear rental',
      'Responsive wilderness-focused visual identity',
    ],
    // Story approved by Lenny 2026-10-04.
    story: [
      'Sucre Bushworks sells camping gear and runs guided trips to campsites around Kenya. I built their website as a full-stack developer. Visitors can browse gear, campsites and trips, add what they want to an inquiry basket, and send it to the team on WhatsApp.',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'TypeScript'], // Confirmed by Lenny 2026-10-04
    team: null,
    cover: img('/images/projects/sucre-bushworks/cover.webp', 'Sucre Bushworks outdoor adventure portal'),
    gallery: [
      img('/images/projects/sucre-bushworks/capture-desktop.webp', 'Sucre Bushworks desktop interface'),
      img('/images/projects/sucre-bushworks/capture-mobile.webp', 'Sucre Bushworks mobile booking view'),
      img('/images/projects/sucre-bushworks/capture-desktop-full.webp', 'Sucre Bushworks full landing page'),
    ],
    featured: false,
    publish: true,
    permission: true, // Confirmed by Lenny 2026-09-27
  },
];

export const projects: Project[] = rawProjects.map((p) => ProjectSchema.parse(p));

export function isVisible(
  project: Project,
  options?: { visibility?: 'production' | 'all' }
): boolean {
  const isProd = options?.visibility === 'production' || process.env.NODE_ENV === 'production';
  if (isProd) {
    return project.publish && (project.type !== 'client' || project.permission);
  }
  return project.publish;
}

export function getProjects(options?: { visibility?: 'production' | 'all' }): Project[] {
  return projects.filter((p) => isVisible(p, options));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getPublishedProjects(): Project[] {
  return getProjects();
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((p) => p.featured);
}

// Client work lives in House Corrino; own products and experiments in House Atreides.
export function realmFor(project: Project): 'atreides' | 'corrino' {
  return project.type === 'client' ? 'corrino' : 'atreides';
}
