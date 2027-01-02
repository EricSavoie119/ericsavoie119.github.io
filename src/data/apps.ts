export interface App {
  name: string;
  comingSoon?: boolean;
  image: string;
  category: string;
  description: string;
  tech: string[];
  links: {
    appStore?: string;
    features?: string;
  };
}

export const apps: App[] = [
  {
    name: 'Onward',
    comingSoon: true,
    image: '/assets/images/apps/Onward/icon.webp',
    category: 'Adaptive running plan',
    description: 'Two weeks of runs and floor workouts, adjusted after everything you record.',
    tech: ['SwiftUI', 'HealthKit'],
    links: { features: '/apps/onward/' },
  },
  {
    name: 'Outfitted',
    comingSoon: true,
    image: '/assets/images/apps/Outfitted/icon.webp',
    category: 'Outfit planner',
    description: 'Outfits for your week and the weather, from the clothes you already own.',
    tech: ['SwiftUI', 'StoreKit', 'Supabase'],
    links: { features: '/apps/outfitted/' },
  },
  {
    name: 'Easymode',
    comingSoon: true,
    image: '/assets/images/apps/EasyMode/icon.webp',
    category: 'A calmer way to manage life admin',
    description: 'Turn loose ends into useful next steps. Review suggested reminders, calendar events and email drafts before anything changes.',
    tech: [],
    links: { features: '/apps/easymode/' },
  },
  {
    name: 'Bread Engineer',
    image: '/assets/images/thumbs/bread-engineer.webp',
    category: 'Bread recipes & dough timer',
    description: 'Plan a loaf, adjust fermentation timing for your dough and kitchen, and follow every stage with reliable step alarms.',
    tech: ['SwiftUI', 'SwiftData', 'AlarmKit', 'ActivityKit', 'Fastlane'],
    links: {
      appStore: 'https://apps.apple.com/gb/app/bread-engineer/id6738381066',
      features: '/apps/bread-engineer/',
    },
  },
  {
    name: 'GridMetrics',
    image: '/assets/images/thumbs/gridmetrics.webp',
    category: 'Clean energy & tariff forecast',
    description: 'Know the cleanest—and with Pro, cheapest—time to use electricity with one practical 24-hour recommendation.',
    tech: ['SwiftUI', 'WidgetKit', 'StoreKit', 'PostHog'],
    links: {
      appStore: 'https://apps.apple.com/gb/app/gridmetrics/id6752292390',
      features: '/apps/gridmetrics/',
    },
  },
  {
    name: 'BeLoved',
    image: '/assets/images/thumbs/beloved.webp',
    category: 'Beautiful relationship tracker',
    description: 'Track anniversaries, milestones, and special dates with notifications to never miss a moment.',
    tech: ['WidgetKit', 'StoreKit Configuration files'],
    links: {
      appStore: 'https://apps.apple.com/gb/app/beloved/id6752829410',
      features: '/apps/beloved/',
    },
  },
  {
    name: 'Infinite Ruler',
    image: '/assets/images/thumbs/infinite-ruler.webp',
    category: 'A calibrated ruler that keeps going',
    description: 'Measure in centimetres or fractional inches with a movable zero, A–B markers and a ruler that continues past one screen.',
    tech: ['SwiftUI', 'Device calibration', 'PostHog'],
    links: {
      appStore: 'https://apps.apple.com/gb/app/infinite-ruler/id6746876762',
      features: '/apps/infinite-ruler/',
    },
  },
  {
    name: 'Flip Clock Flow',
    image: '/assets/images/thumbs/flip-clock-flow.webp',
    category: 'Elegant flip clock + focus timer',
    description: 'A calm flip clock and focus timer with themes, widgets, Live Activities and optional distraction blocking.',
    tech: ['SwiftUI', 'WidgetKit', 'ActivityKit', 'FamilyControls'],
    links: {
      appStore: 'https://apps.apple.com/gb/app/flip-clock-flow/id6752408901',
      features: '/apps/flip-clock-flow/',
    },
  },
  {
    name: 'LookAtYourself',
    image: '/assets/images/apps/LookAtYourself/icon.webp',
    category: 'Screen Time with a mirror pause',
    description: 'Choose what steals your time, set a daily limit, and face a private mirror pause before deciding whether to keep scrolling.',
    tech: ['SwiftUI', 'FamilyControls', 'DeviceActivity', 'StoreKit'],
    links: {
      appStore: 'https://apps.apple.com/app/id6804757024',
      features: '/apps/look-at-yourself/',
    },
  },
];

export const retiredApps: App[] = [
  {
    name: 'Curiosity AI',
    image: '/assets/images/thumbs/curiosity-ai.webp',
    category: 'Anonymous community chat · 2025–2026',
    description: 'An experiment in anonymous, topic-based conversation with AI-assisted expression and moderation.',
    tech: ['SwiftUI', 'WebSockets', 'AWS Lambda', 'DynamoDB', 'OpenAI'],
    links: {},
  },
  {
    name: 'Swivo',
    image: '/assets/images/thumbs/swivo.webp',
    category: 'AI-generated social video · 2025–2026',
    description: 'An exploration of a social feed built around cloud-generated images and video.',
    tech: ['UIKit', 'Google Cloud', 'Vertex AI', 'Veo', 'Cloud Storage'],
    links: {},
  },
  {
    name: 'SuperGoodBudget',
    image: '/assets/images/thumbs/super-good-budget.webp',
    category: 'Personal budgeting · 2025–2026',
    description: 'A zero-based budgeting and spending tracker inspired by envelope budgeting.',
    tech: [],
    links: {},
  },
  {
    name: 'Loan Calculator Smart',
    image: '/assets/images/thumbs/loan-calculator-smart.webp',
    category: 'Loan comparison · 2025–2026',
    description: 'A loan comparison calculator with interactive charts, breakeven calculations and PDF reports.',
    tech: ['Swift Charts'],
    links: {},
  },
  {
    name: 'Tip Calculator Fast',
    image: '/assets/images/thumbs/tip-calculator-fast.webp',
    category: 'Tip calculator · 2025–2026',
    description: 'A fast tip and bill-splitting calculator built around keyboard-first input.',
    tech: [],
    links: {},
  },
  {
    name: 'Water?',
    image: '/assets/images/thumbs/water.webp',
    category: 'Hydration tracker · 2025–2026',
    description: 'A lightweight daily water-intake tracker.',
    tech: [],
    links: {},
  },
];
