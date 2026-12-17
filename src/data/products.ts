import {
  BellRing,
  Bot,
  CalendarCheck,
  Car,
  ChartLine,
  Dog,
  FileText,
  Gamepad2,
  Globe,
  Hammer,
  Heart,
  Laptop,
  Podcast,
  Rocket,
  Smartphone,
  Ticket,
  Wrench,
} from 'lucide-astro';

export const liveProducts = [
  {
    name: 'Capgo',
    url: 'https://capgo.app',
    badge: 'Live product',
    icon: Rocket,
    color: '#1f7a55',
    screenshot: '/screenshots/capgo.webp',
    description:
      'Open-source live updates and native build tooling for Capacitor apps, built for teams that need to ship fixes without waiting for app store review.',
    tags: ['Capacitor', 'Live updates', 'SaaS'],
  },
  {
    name: 'BeWise',
    url: 'https://bewise.love',
    badge: 'Live product',
    icon: Heart,
    color: '#c43f72',
    screenshot: '/screenshots/bewise.webp',
    description:
      'A daily motivation app that brings short, useful encouragement to the phone with a focused mobile experience.',
    tags: ['iOS', 'Motivation', 'Wellness'],
    links: [
      {
        label: 'App Store',
        url: 'https://apps.apple.com/us/app/bewise-daily-quotes-wisdom/id1448918843',
      },
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=ee.forgr.bewise' },
    ],
  },
  {
    name: 'Mimesis',
    url: 'https://mimesis.fun',
    badge: 'Party app',
    icon: Gamepad2,
    color: '#6d4aff',
    screenshot: '/screenshots/mimesis.webp',
    description:
      'A fast mime game for friends and family, designed around quick rounds, simple rules, and group play from one phone.',
    tags: ['Game', 'Friends', 'Mobile'],
    links: [
      {
        label: 'App Store',
        url: 'https://apps.apple.com/us/app/mimesis-charades-party-game/id1559423136',
      },
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=ee.forgr.mimesis',
      },
    ],
  },
  {
    name: 'Simple Fest',
    url: 'https://simplefest.app',
    badge: 'Live product',
    icon: Ticket,
    color: '#0f766e',
    screenshot: '/screenshots/simple-fest.webp',
    description:
      'A ticket scanner for small events that checks QR tickets imported from CSV, Excel, or Google Sheets, with offline check-in synced across devices.',
    tags: ['iOS', 'Android', 'Events'],
    links: [
      {
        label: 'App Store',
        url: 'https://apps.apple.com/us/app/simple-fest-ticket-scanner/id6821213687',
      },
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=ee.forgr.festivalscan',
      },
    ],
  },
  {
    name: 'Monday Quest',
    url: 'https://mondayquest.com',
    badge: 'Live product',
    icon: CalendarCheck,
    color: '#b45309',
    screenshot: '/screenshots/monday-quest.webp',
    description:
      'A year of weekly challenges, one every Monday, with each day of the week ticked off in ink as the quest gets done.',
    tags: ['Android', 'Challenges', 'Habits'],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=ee.forgr.mondayquest',
      },
    ],
  },
  {
    name: 'Auto Browse',
    url: 'https://autobrowse.dev',
    badge: 'Live product',
    icon: Globe,
    color: '#15803d',
    screenshot: '/screenshots/auto-browse.webp',
    description:
      'An AI browser for the phone that reads pages, compares prices, and gets things done on the web for you.',
    tags: ['Android', 'AI', 'Browser'],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=app.capgo.browser',
      },
    ],
  },
  {
    name: 'Forgr',
    url: 'https://forgr.ee',
    badge: 'Live product',
    icon: Hammer,
    color: '#c45b1c',
    screenshot: '/screenshots/forgr-app.webp',
    description:
      'Make tiny personal tools just by chatting, then learn concepts by playing with them, all inside one mobile app.',
    tags: ['Android', 'AI', 'Tools'],
    links: [
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=app.capgo.mapp',
      },
    ],
  },
  {
    name: 'Capve',
    url: 'https://capve.app',
    badge: 'Live product',
    icon: ChartLine,
    color: '#4d7c0f',
    screenshot: '/screenshots/capve.webp',
    description:
      'One tracking dashboard for casino affiliates. Open source and self-hostable on Cloudflare.',
    tags: ['Affiliates', 'Open source', 'SaaS'],
    links: [
      { label: 'Start trial', url: 'https://capve.app/register' },
      { label: 'Pricing', url: 'https://capve.app/pricing' },
      { label: 'GitHub', url: 'https://github.com/Cap-go/Capve' },
    ],
  },
  {
    name: 'capcast',
    url: 'https://capcast.app',
    badge: 'Live product',
    icon: Podcast,
    color: '#ea580c',
    screenshot: '/screenshots/capcast.webp',
    description:
      'Every blog post becomes a podcast episode. Listed on Apple and Spotify. Linked back to your article.',
    tags: ['Podcasts', 'Blogs', 'SaaS'],
    links: [{ label: 'Sign up', url: 'https://capcast.app/register' }],
  },
  {
    name: 'Capsim',
    url: 'https://capsim.app',
    badge: 'Live product',
    icon: Smartphone,
    color: '#6d28d9',
    screenshot: '/screenshots/capsim.webp',
    description:
      'Cloud iOS simulators and Android emulators for you and your AI agents, so an agent can reproduce a bug and send screenshots of the fix.',
    tags: ['iOS', 'Android', 'AI agents'],
    links: [{ label: 'Dashboard', url: 'https://capsim.app/dashboard' }],
  },
  {
    name: 'caprun',
    url: 'https://caprun.app',
    badge: 'Live product',
    icon: Laptop,
    color: '#ea6c3c',
    screenshot: '/screenshots/caprun.webp',
    description:
      'Disposable Mac sessions for AI agents and your own code: build iOS apps, run Swift tests and boot simulators over MCP, SDK or REST, paid by the minute.',
    tags: ['macOS', 'AI agents', 'SaaS'],
  },
  {
    name: 'Captern',
    url: 'https://captern.app',
    badge: 'Live product',
    icon: BellRing,
    color: '#1d4ed8',
    screenshot: '/screenshots/captern.webp',
    description:
      'An open-source on-call pager for iPhone and Android. Your monitoring calls a URL and your phone rings like an alarm or an incoming call.',
    tags: ['iOS', 'Android', 'Open source'],
    links: [{ label: 'GitHub', url: 'https://github.com/Cap-go/ringops' }],
  },
  {
    name: 'Rove',
    url: 'https://rove.computer',
    badge: 'Live product',
    icon: Bot,
    color: '#d97706',
    screenshot: '/screenshots/rove.webp',
    description:
      'Chat with AI bots that each have their own cloud computer, memory, ticket board and routines, with live desktop takeover when they need a hand.',
    tags: ['AI', 'Agents', 'SaaS'],
  },
  {
    name: 'Madeira Service',
    url: 'https://madeira-services.app',
    badge: 'Live product',
    icon: Wrench,
    color: '#0e7490',
    screenshot: '/screenshots/madeira-service.webp',
    description:
      'Find trusted local help on Madeira island. Verified providers send offers, clients pay them directly by MB WAY, free and without commission.',
    tags: ['Madeira', 'Services', 'Marketplace'],
    links: [{ label: 'Use on the web', url: 'https://madeira-services.app/app/' }],
  },
  {
    name: 'tslap.store',
    url: 'https://tslap.store',
    badge: 'Live product',
    icon: Car,
    color: '#b91c1c',
    screenshot: '/screenshots/tslap.webp',
    description:
      "Apps for the car's browser: navigation with speed camera alerts, a speed test, engine sound and friends on a map with walkie-talkie calls.",
    tags: ['Car', 'Web apps', 'Navigation'],
  },
];

type UpcomingProduct = {
  name: string;
  badge: string;
  icon: (typeof liveProducts)[number]['icon'];
  color: string;
  screenshot?: string;
  description: string;
};

export const upcomingProducts: UpcomingProduct[] = [
  {
    name: 'Devis Facile',
    badge: 'Coming next',
    icon: FileText,
    color: '#0d8b7e',
    screenshot: '/screenshots/devis-facile.webp',
    description:
      'A simple quote and invoice builder for independents and small teams that need clean documents without spreadsheet drift.',
  },
  {
    name: 'Dogfood Scanner',
    badge: 'Coming next',
    icon: Dog,
    color: '#1f7a55',
    description:
      'A label scanner that helps dog owners read ingredients and compare food quality from the aisle.',
  },
];

export const productCount = liveProducts.length + upcomingProducts.length;

export const heroShowcase = ['Capgo', 'Simple Fest', 'Mimesis'].map((name) => {
  const product = liveProducts.find((item) => item.name === name);
  if (!product) throw new Error(`Unknown hero product: ${name}`);
  return product;
});
