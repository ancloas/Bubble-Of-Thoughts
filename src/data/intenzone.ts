import type { ImageMetadata } from 'astro';

import focusHud from '../assets/intenzone/focus-hud.webp';
import intention from '../assets/intenzone/intention.webp';
import zones from '../assets/intenzone/zones.webp';
import leisure from '../assets/intenzone/leisure.webp';
import intentions from '../assets/intenzone/intentions.webp';
import analysis from '../assets/intenzone/analysis.webp';
import analysisTime from '../assets/intenzone/analysis-time.webp';

export interface IntenzoneScreen {
  id: string;
  label: string;
  caption: string;
  description: string;
  alt: string;
  image: ImageMetadata;
  heroOrder?: number;
}

export const INTENZONE = {
  name: 'IntenZone',
  slug: 'intenzone',
  tagline: 'Focus. Earn. Unlock.',
  status: 'Available now',
  version: '1.0.1',
  releaseUpdated: '2026-12-26',
  platform: 'Windows 10 & 11',
  platformShort: 'Windows 10 & 11 (64-bit)',
  size: '≈ 77 MB',
  sizeBytes: 80_384_947,
  price: 'Free for personal use',
  downloadUrl:
    'https://github.com/ancloas/IntenZone-Release/releases/download/v1.0.1/Intenzone_v1.0.1.exe',
  releasePageUrl:
    'https://github.com/ancloas/IntenZone-Release/releases/tag/v1.0.1',
  repositoryUrl: 'https://github.com/ancloas/IntenZone-Release',
  sha256: 'f62da6e9f006587af745fafdacad29cfcf86a9b6f0f001fc00d3c10cd5515198',
  fileName: 'Intenzone_v1.0.1.exe',
  taglineLong: 'Focus with intention. Earn your breaks.',
  summary:
    'IntenZone is an intent-based focus app for Windows. Name what you are working on, let IntenZone hold the line against distractions, and earn credits you can spend on guilt-free leisure time. Built for students revising for finals and anyone with deep work to do.',
  shortDescription:
    'An intent-based focus app for Windows, made for students and anyone with deep work to do. Name your intention, block the noise, earn credits, and unlock leisure time that ends on its own.',
  tourGifPath: '/demos/intenzone-tour.gif',
  tourGifAlt:
    'Animated tour of IntenZone with a student profile: typing a revision intention, a 27-minute Exam Prep focus session, zones with photo covers, leisure mode and the analysis dashboard.',
  beforeAfterGifPath: '/demos/intenzone-before-after.gif',
  beforeAfterGifAlt:
    'Before and after IntenZone: youtube.com loads a never-ending video feed before IntenZone; during a focus session the same site shows IntenZone Focus Mode; after the session an earned leisure break unlocks the site.',
  markPath: '/brand/intenzone-mark.svg',
  markPngPath: '/brand/intenzone-mark.png',
  wordmarkPath: '/brand/intenzone-wordmark.png',
} as const;

export const INTENZONE_SCREENS: IntenzoneScreen[] = [
  {
    id: 'focus',
    label: 'Focus HUD',
    caption: 'Stay with the work.',
    description:
      'A calm ring timer shows focused time, off-zone time and your next credit while you revise Chapter 6 — with 8 allowed sites, 7 blocked targets and 20 global blocks in plain sight.',
    alt: 'IntenZone Focus HUD for a 27 minute Exam Prep session revising Chapter 6: Cell Biology, with focused and off-zone stats, 8 allowed sites, 7 blocked targets and 20 global blocks.',
    image: focusHud,
    heroOrder: 1,
  },
  {
    id: 'intention',
    label: 'Intention',
    caption: 'Start with one clear intention.',
    description:
      'Type what you are working on — like “Revise Chapter 6: Cell Biology” — and pick a focus length. IntenZone holds the line while you do it.',
    alt: 'IntenZone home screen asking “What are you working on, Ananya?” with “Revise Chapter 6: Cell Biology” typed and 25 minute, 45 minute, 1 hour, 90 minute and open-ended focus options.',
    image: intention,
  },
  {
    id: 'zones',
    label: 'Zones',
    caption: 'Your study zones, brought to life.',
    description:
      'Each zone is a playbook with its own cover photo: the sites that earn credits and the ones that stay blocked while you focus. Exam Prep, Assignments, Coding Lab, Maths, Reading and Writing.',
    alt: 'IntenZone Zones screen with six student zones — Assignments, Coding Lab, Exam Prep, Maths, Reading and Writing — each with a photo cover and rewarded and blocked counts.',
    image: zones,
    heroOrder: 3,
  },
  {
    id: 'leisure',
    label: 'Leisure',
    caption: 'Spend credits on a real break.',
    description:
      'After the session, buy a block of unblocked time with credits from focused work. When the block ends, blocking returns automatically.',
    alt: 'IntenZone Leisure screen showing 7 minutes 42 seconds left in a 15 minute block and a balance of 92 credits.',
    image: leisure,
    heroOrder: 2,
  },
  {
    id: 'intentions',
    label: 'Intentions shelf',
    caption: 'Pick up where you left off.',
    description:
      'Saved intentions keep their own policy. Restart “Revise Chapter 6: Cell Biology” or “Build the coding club website” in one click, review the rules, or tidy the shelf.',
    alt: 'IntenZone Intentions shelf listing saved student intentions: Build the coding club website, Revise Chapter 6: Cell Biology, Read two chapters of Deep Work, Make a revision timetable for finals and Make flashcards for organic chemistry.',
    image: intentions,
    heroOrder: 4,
  },
  {
    id: 'analysis',
    label: 'Analysis',
    caption: 'See where your term went.',
    description:
      'Focus trends, credit balance, strongest hours and a year-long scorecard turn a messy term into something you can read. Time on plan sits at 41% in this sample month.',
    alt: 'IntenZone Analysis dashboard for a student month: 11 hours 36 minutes of focus, 92 credits, 41% time on plan, 94 credit best day, focus-over-time and credit-balance charts.',
    image: analysis,
  },
  {
    id: 'analysis-time',
    label: 'Time well spent?',
    caption: 'Know what pulled you away.',
    description:
      'A plain list of where your time went, how much of it was intentional, paid leisure or everyday life — plus one button to clear it whenever you like.',
    alt: 'IntenZone Analysis screen showing a yearly habit scorecard and a ranked list of where time went, including instagram.com, khanacademy.org, youtube.com, chatgpt.com and docs.google.com.',
    image: analysisTime,
  },
];

export const HERO_SCREENS = [...INTENZONE_SCREENS]
  .filter((screen) => typeof screen.heroOrder === 'number')
  .sort((a, b) => (a.heroOrder ?? 0) - (b.heroOrder ?? 0));

export const INTENZONE_STEPS = [
  {
    number: '01',
    title: 'Name it.',
    text: 'Tell IntenZone what you are working on — “Revise Chapter 6: Cell Biology” — and pick a zone and focus length. That sentence becomes the session’s intention.',
  },
  {
    number: '02',
    title: 'Hold the line.',
    text: 'While the session runs, distracting sites are blocked and the HUD keeps an honest count of focused and off-zone time.',
  },
  {
    number: '03',
    title: 'Earn the break.',
    text: 'Every focused minute earns one credit. Credits are stored on your PC and have no cash value — they buy leisure time, nothing else.',
  },
  {
    number: '04',
    title: 'Unlock leisure.',
    text: 'Spend two credits per minute on an unblocked block. When it ends, blocking returns on its own after a short grace period.',
  },
];

export const INTENZONE_BEFORE_AFTER = [
  {
    label: 'Before IntenZone',
    icon: 'play',
    title: 'One quick video. Forty minutes gone.',
    text: 'A distracting site opens and the feed keeps pulling you in. There is always one more video, one more short, one more autoplay.',
  },
  {
    label: 'After IntenZone · focus session',
    icon: 'shield',
    title: 'The same click, met by Focus Mode.',
    text: 'While a session runs, youtube.com and the other blocked sites hit a simple Focus Mode page instead. Your intention and countdown stay in front of you.',
  },
  {
    label: 'After the session',
    icon: 'coins',
    title: 'A break you earned, not one you fell into.',
    text: 'Spend credits on an unblocked leisure block. When the timer ends, blocking returns automatically — no willpower required.',
  },
];

export const INTENZONE_FEATURES = [
  {
    icon: 'target',
    title: 'Intention-first sessions',
    text: 'Start from a sentence, not a stopwatch. “Revise Chapter 6: Cell Biology”, 25 minutes, and you are in. Saved intentions remember their own rules.',
  },
  {
    icon: 'layers',
    title: 'Zones with their own covers',
    text: 'Build study zones around the way you actually work — Exam Prep, Assignments, Coding Lab, Maths, Reading, Writing. Add a cover photo and the rules that earn or block each site.',
  },
  {
    icon: 'timer',
    title: 'A HUD that stays calm',
    text: 'Focused time, off-zone time, next credit and the active rules — visible when you need them, out of the way when you do not.',
  },
  {
    icon: 'coins',
    title: 'Credits with a real cost',
    text: 'One focused minute earns one credit. Leisure costs two credits per minute, so a break is something you choose and pay for.',
  },
  {
    icon: 'chart',
    title: 'Analysis, not guesswork',
    text: 'See focus over time, credit balance, your strongest hours, a year-long scorecard and where your term actually went.',
  },
  {
    icon: 'shield',
    title: 'Local-first by design',
    text: 'No account, no cloud sync and no telemetry. Your zones, intentions, credits and history live in one folder on your PC.',
  },
];

export const INTENZONE_TRUST_POINTS = [
  {
    icon: 'smartphone',
    title: 'Free for personal use',
    text: 'No subscription, no account and no ads.',
  },
  {
    icon: 'shield',
    title: 'Local-first',
    text: 'Your data stays on your Windows PC.',
  },
  {
    icon: 'eye-off',
    title: 'No telemetry',
    text: 'No analytics, no crash reports, no ad IDs.',
  },
  {
    icon: 'lock',
    title: 'Verified updates',
    text: 'Signed manifest and SHA-256 checked before install.',
  },
];

export const INTENZONE_WHATS_NEW = [
  {
    title: 'Security',
    icon: 'shield',
    items: [
      'Updates are verified with a signed release manifest and SHA-256 fingerprint before installation.',
      'Privileged DNS, certificate and update state moved to admin-only storage, with a backed-up certificate authority rotation.',
    ],
  },
  {
    title: 'Performance & reliability',
    icon: 'zap',
    items: [
      'Faster startup and a smoother focus timer.',
      'Lighter background activity and more reliable session-end and shutdown cleanup.',
      'Improved update download and retry handling.',
      'Clearer bring-to-front behaviour for session nudges and toast controls.',
    ],
  },
  {
    title: 'Design',
    icon: 'sparkles',
    items: [
      'Redesigned Zones, Intentions, Global Blocks and Leisure screens with one calm, consistent layout.',
      'New open-ring brand mark with an amber intent dot.',
    ],
  },
  {
    title: 'Privacy',
    icon: 'eye-off',
    items: [
      'No changes to how your data is stored or what is collected.',
      'The Privacy Notice (v1.2) and EULA (v1.1) explain update checks, background running and the local certificate in plain language.',
    ],
  },
];

export const INTENZONE_INSTALL_NOTES = [
  {
    icon: 'monitor',
    title: 'Windows 10 or 11',
    text: 'IntenZone is built for 64-bit Windows. It does not run on macOS, Linux, Android or iOS.',
  },
  {
    icon: 'key',
    title: 'Administrator access is required',
    text: 'IntenZone needs elevated rights to run its local DNS resolver and redirect blocked pages. Use it on a device you own or are authorised to manage.',
  },
  {
    icon: 'shield',
    title: 'SmartScreen may warn you',
    text: 'The installer is not code-signed yet, so Windows may show “Windows protected your PC”. Choose More info → Run anyway only after the SHA-256 matches.',
  },
  {
    icon: 'file-text',
    title: 'You accept the legal documents first',
    text: 'On first launch, read and accept the EULA, Terms and Privacy Notice. If you decline, the app exits without changing your system.',
  },
  {
    icon: 'refresh',
    title: 'No Git or OpenSSL needed',
    text: 'Certificates are generated with the bundled cryptography library. If you used an older release that asked for Git, you no longer need it.',
  },
  {
    icon: 'trash',
    title: 'Uninstall is manual — and documented',
    text: 'Quit IntenZone, delete the app and its AppData folder, remove the IntenzoneCA certificate, and reset your DNS to automatic. The Privacy Notice walks through each step.',
  },
];

export const INTENZONE_FAQS = [
  {
    q: 'Is IntenZone really free?',
    a: 'Yes. IntenZone 1.0.1 is free for personal, non-commercial use under the End User License Agreement. There is no account, subscription or advertising. Credits are a local engagement mechanic with no monetary value.',
  },
  {
    q: 'Does IntenZone see my browsing history?',
    a: 'No. IntenZone records the domain or app that holds the foreground, plus how long it held it, in a local folder on your PC. It never sends that history to us. There is no telemetry or analytics. The only outbound traffic is an update check that sends the current app version, and an optional download from GitHub if you choose to update.',
  },
  {
    q: 'Why does IntenZone need Administrator access and change DNS?',
    a: 'Blocking is enforced through a local DNS resolver, which needs administrator rights and a change to your network adapter’s DNS settings. IntenZone also installs a private local root certificate called IntenzoneCA so blocked pages can show a local redirect page. EULA section 4 and the Privacy Notice explain exactly what changes and how to undo it.',
  },
  {
    q: 'Will it work on macOS, Linux or my phone?',
    a: 'No. IntenZone 1.0.1 is a Windows desktop app for Windows 10 and 11. Other platforms are not supported today.',
  },
  {
    q: 'How do credits and leisure work?',
    a: 'Each focused minute earns one credit. Leisure blocks cost two credits per minute — so a 15-minute break costs 30 credits. When a leisure block ends, there is a two-minute grace period before blocking returns automatically. Ending leisure early does not refund credits already spent.',
  },
  {
    q: 'Can IntenZone stop me from visiting a site if I really want to?',
    a: 'Not with certainty. IntenZone is a self-imposed focus tool, not a parental control system or a security boundary. A determined user can bypass any local blocker. It is also not a safety product — do not use it to block emergency, medical, financial or safety services.',
  },
  {
    q: 'Why does Windows SmartScreen show a warning?',
    a: 'The IntenZone installer is not code-signed yet. That can trigger a SmartScreen prompt. Download only from the official GitHub release linked on this page, verify the SHA-256 hash shown above, and only then choose More info → Run anyway if you trust it.',
  },
  {
    q: 'How do I uninstall IntenZone completely?',
    a: 'Quit IntenZone from the tray menu. Delete Intenzone_v1.0.1.exe and the folder C:\\Users\\<YourName>\\AppData\\Local\\BubbleOfThoughts\\Intenzone\\. Remove the IntenzoneCA certificate from Trusted Root Certification Authorities, turn off any IntenZone scheduled task, and set IPv4 and IPv6 DNS back to automatic. Full steps are in the Privacy Notice and README.',
  },
];

export const INTENZONE_SYSTEM_CHANGES = [
  {
    icon: 'globe',
    title: 'A local DNS resolver',
    text: 'While IntenZone runs, DNS resolution goes through a resolver on your own machine. This affects all apps on the device, not just browsers.',
  },
  {
    icon: 'lock',
    title: 'A local root certificate',
    text: 'IntenzoneCA is generated on your PC and added to the Windows trusted root store so blocked pages can show a local page without a browser warning.',
  },
  {
    icon: 'key',
    title: 'Administrator privileges',
    text: 'Elevated rights are required to change network settings. IntenZone cannot enforce blocking without them.',
  },
  {
    icon: 'refresh',
    title: 'Optional auto-start and recovery',
    text: '“Start IntenZone at sign-in” is off by default. A temporary DNS repair task helps restore your original DNS after a crash or power loss.',
  },
];
