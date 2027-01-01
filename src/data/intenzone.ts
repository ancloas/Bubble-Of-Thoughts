import type { ImageMetadata } from 'astro';

import s01Closed from '../assets/intenzone/01-closed.png';
import s02Guarding from '../assets/intenzone/02-guarding.png';
import s03Leisure from '../assets/intenzone/03-leisure.png';
import s04Unlocked from '../assets/intenzone/04-youtube-unlocked.png';
import s05StudyHome from '../assets/intenzone/05-study-home.png';
import s06StudyConfirm from '../assets/intenzone/06-study-confirm.png';
import s07InFocus from '../assets/intenzone/07-in-focus.png';
import s08Reward from '../assets/intenzone/08-reward.png';
import s09Zones from '../assets/intenzone/09-zones-final.png';
import s10Profile from '../assets/intenzone/10-profile-dark.png';
import s11EndCard from '../assets/intenzone/11-end-card.png';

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
  tagline: 'Do what you intent to.',
  taglineSecond: 'Work on what matters.',
  taglineThird: 'Enjoy as if you have earned it.',
  status: 'Available now',
  version: '1.0.2',
  releaseUpdated: '2027-01-01',
  platform: 'Windows 10 & 11',
  platformShort: 'Windows 10 & 11 (64-bit)',
  size: '≈ 76.8 MB',
  sizeBytes: 80_521_242,
  price: 'Free for personal use',
  downloadUrl:
    'https://github.com/ancloas/IntenZone-Release/releases/download/v1.0.2/Intenzone_v1.0.2.exe',
  releasePageUrl:
    'https://github.com/ancloas/IntenZone-Release/releases/tag/v1.0.2',
  virusTotalUrl: '' as string,
  virusTotalSummary: 'Scan pending for v1.0.2',
  sha256: '55c7c68a7558db99b343e4690a34be37e63aabe6fc0bbd4aecb313311b7bd675',
  fileName: 'Intenzone_v1.0.2.exe',
  taglineLong: 'Do what you intent to. Work on what matters. Enjoy as if you have earned it.',
  summary:
    'You open your laptop to work — and an hour later you are still scrolling. IntenZone blocks the sites and apps that pull you away, so you can do what you intent to. Your focus earns the focus coins that pay for your entertainment: work on what matters, and enjoy the break as if you earned it — because you did.',
  shortDescription:
    'You sit down to work, and an hour later you are still scrolling. IntenZone is a Windows-native focus app that blocks the distracting sites and apps you choose, so you can do what you intent to — and enjoy your entertainment as if you have earned it. Because you did.',
  storyGifPath: '/demos/intenzone-story-v3.gif',
  storyWebpPath: '/demos/intenzone-story-v3.webp',
  storyGifAlt:
    'IntenZone story demo with demo profile Alex: exam tomorrow at 9 AM, a YouTube tab pulls Alex away for two hours and forty-seven minutes; with IntenZone guarding, youtube.com is blocked with no free pause; a 25-minute study session earns 25 credits; leisure costs 30 credits for 15 minutes; YouTube opens deliberately and re-blocks when the timer ends.',
  storyGifWidth: 1200,
  storyGifHeight: 675,
  storyWebpWidth: 1600,
  storyWebpHeight: 900,
  storyGifSeconds: 68,
  markPath: '/brand/intenzone-mark.svg',
  markPngPath: '/brand/intenzone-mark.png',
  wordmarkPath: '/brand/intenzone-wordmark.svg',
} as const;

export const INTENZONE_SCREENS: IntenzoneScreen[] = [
  {
    id: 'before',
    label: 'Before IntenZone',
    caption: 'One hour later, still scrolling.',
    description:
      'Before IntenZone, the old habit opens youtube.com and the feed does the rest. An hour disappears - and nothing pulls you back.',
    alt: 'Before IntenZone: a YouTube-style feed at 8:00 PM with the caption "One hour later, still scrolling."',
    image: s01Closed,
  },
  {
    id: 'guarding',
    label: 'Guarding',
    caption: 'You did not come here on purpose.',
    description:
      'With IntenZone guarding, autopilot hits a wall you built yourself. When youtube.com is blocked, IntenZone shows a brief local "Website blocked" card alongside the browser error page — no free pause. (Screenshot shows the classic story frame.)',
    alt: 'IntenZone blocked page reading "youtube.com is blocked. You did not come here on purpose." with "The wall holds - no free pause" beside it.',
    image: s02Guarding,
  },
  {
    id: 'leisure',
    label: 'Leisure screen',
    caption: 'Spend what you earned.',
    description:
      'Leisure: 15 minutes for 30 credits, bought with focused minutes. Earned by focusing, not by reaching for a card.',
    alt: 'IntenZone Leisure screen offering 15 minutes for 30 credits with balance and receipt details.',
    image: s03Leisure,
    heroOrder: 3,
  },
  {
    id: 'leisure-open',
    label: 'Leisure active',
    caption: 'Open on purpose.',
    description:
      'Leisure starts: blocking is off for 15 minutes while the countdown runs. youtube.com opens deliberately with a "Leisure active - 14:12 left" pill; when the timer ends, the wall returns.',
    alt: 'YouTube-style feed open with a teal "Leisure active - 14:12 left" pill during a deliberate IntenZone leisure break.',
    image: s04Unlocked,
  },
  {
    id: 'study-home',
    label: 'Study home',
    caption: 'Name the intention.',
    description:
      'Home: type "Study for the biology exam", pick 25 minutes and start. Exam tomorrow, 9:00 PM - one tab, one clear intention.',
    alt: 'IntenZone Home with "Study for the biology exam" typed, 25 minutes selected, and the option to see previous sessions.',
    image: s05StudyHome,
    heroOrder: 1,
  },
  {
    id: 'study-confirm',
    label: 'Set the session',
    caption: 'Set the session.',
    description:
      'Confirm the 25-minute session with the Morning study policy: 25 minutes with Morning study, Start focus turns the wall on.',
    alt: 'IntenZone confirm sheet with 25 minutes, Morning study policy, time block, intended sites and the Start focus button.',
    image: s06StudyConfirm,
  },
  {
    id: 'in-focus',
    label: 'In focus',
    caption: '25 focused minutes.',
    description:
      'The HUD counts 00:00 to 25:00. The wall holds, the timer runs, and credits accrue - one coin for every focused minute.',
    alt: 'IntenZone Focus HUD showing 25:08 remaining, 27 minutes focused and 25 coins, with the study intention and policy wall listed below.',
    image: s07InFocus,
    heroOrder: 2,
  },
  {
    id: 'reward',
    label: 'Reward',
    caption: 'Rewarded for the work.',
    description:
      'Session complete: 25 focused minutes, 25 credits earned. Preparation done - now you deserve a break.',
    alt: 'Session complete celebration showing 25 minutes, 25 credits earned and the intention "Study for the biology exam".',
    image: s08Reward,
  },
  {
    id: 'zones',
    label: 'Zones',
    caption: 'Set the rules once.',
    description:
      'Set the rules once. Start any session. Zones put Deep work, Morning study, Exams and Gaming on their own playbooks - rewarded and blocked sites, cover shots and policies that apply automatically.',
    alt: 'IntenZone Zones screen with Deep work, Morning study, Exams and Gaming cards, each with rewarded and blocked counts and quick-start controls.',
    image: s09Zones,
    heroOrder: 4,
  },
  {
    id: 'profile',
    label: 'Profile',
    caption: 'Your machine, your rules.',
    description:
      'Theme, app rules, global blocks and startup live under your profile. Dark or light, your rules follow you.',
    alt: 'IntenZone Profile screen in dark theme with Appearance Light/Dark options, Global Blocks and other app controls.',
    image: s10Profile,
  },
  {
    id: 'end-card',
    label: 'Why IntenZone',
    caption: 'Your evening, on purpose.',
    description:
      'The IntenZone open-ring mark and wordmark: Focus, Earn, Unlock. The story ends with work done and a break that was actually earned.',
    alt: 'IntenZone end card with the open-ring mark, wordmark and the lines "Focus. Earn. Unlock." and "Hold the line while you do it. By Bubble of Thoughts."',
    image: s11EndCard,
  },
];

export const HERO_SCREENS = [...INTENZONE_SCREENS]
  .filter((screen) => typeof screen.heroOrder === 'number')
  .sort((a, b) => (a.heroOrder ?? 0) - (b.heroOrder ?? 0));

/** The still used for the home/catalogue feature card and the product hero. */
export const INTENZONE_FEATURED_SCREEN =
  INTENZONE_SCREENS.find((screen) => screen.id === 'in-focus') ?? INTENZONE_SCREENS[0];

export const INTENZONE_STEPS = [
  {
    number: '01',
    title: 'Name your intention.',
    text: 'Tell IntenZone what you are working on — “Study for the biology exam” — and choose a zone and focus length. It keeps that intention in front of you for the whole session.',
  },
  {
    number: '02',
    title: 'Distractions stand blocked.',
    text: 'While the session runs, the distracting sites and apps you chose are blocked on your PC. IntenZone stands on the frontline of your attention so you can stay with the work instead of wandering your own system.',
  },
  {
    number: '03',
    title: 'Every focused minute earns a coin.',
    text: 'Stay on the apps and sites that belong to your work and you earn one focus coin per focused minute. Coins live only inside IntenZone and cannot be bought.',
  },
  {
    number: '04',
    title: 'Pay for your entertainment.',
    text: 'When you want a break, spend focus coins to unlock leisure time: two coins per minute. When it ends, blocking returns on its own after a short grace period.',
  },
];

export const INTENZONE_BEFORE_AFTER = [
  {
    label: 'Before IntenZone',
    icon: 'play',
    title: 'One tab. Two hours forty-seven minutes gone.',
    text: 'At 9:00 PM, Alex opens youtube.com to study biology. The old habit takes the next click; by 11:47 PM the night is gone, biology notes opened: 0 pages.',
  },
  {
    label: 'After IntenZone · guarding',
    icon: 'shield',
    title: 'The old habit hits a wall you built.',
    text: 'With IntenZone guarding, the same autopilot click stops right away: youtube.com is blocked. A brief local card reminds you why — no free pause.',
  },
  {
    label: 'After the work · earned leisure',
    icon: 'coins',
    title: 'A break you earned, not one you fell into.',
    text: 'Twenty-five focused minutes earn 25 focus coins. Spend 30 on 15 minutes of deliberate leisure; when the timer ends, the wall returns. Your evening, on purpose.',
  },
];

export const INTENZONE_FEATURES = [
  {
    icon: 'target',
    title: 'Intention-first sessions',
    text: 'Start from a sentence, not a stopwatch. “Study for the biology exam”, 25 minutes, and you are in. Saved intentions remember their rules.',
  },
  {
    icon: 'layers',
    title: 'Zones with their own covers',
    text: 'Shape zones around the way you actually work — Deep work, Morning study, Exams, Gaming. Add a cover photo, the sites and apps that count as your work, and those that stay blocked.',
  },
  {
    icon: 'timer',
    title: 'A HUD that keeps you honest',
    text: 'Focused time, off-zone time, your next focus coin and the active rules — visible when you need them, out of the way when you do not.',
  },
  {
    icon: 'coins',
    title: 'Focus coins you actually earn',
    text: 'Every focused minute earns one focus coin; leisure costs two coins per minute. Entertainment is paid for with attention you spent on purpose — not with a card on impulse.',
  },
  {
    icon: 'chart',
    title: 'Analysis, not guesswork',
    text: 'See focus over time, focus-coin balance, your strongest hours, a year-long scorecard and where your term actually went.',
  },
  {
    icon: 'shield',
    title: 'Local-first by design',
    text: 'No account and no cloud sync. Your zones, intentions, focus coins and history live in one folder on your PC.',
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
    title: 'Anonymous by default',
    text: 'Minimal usage stats only — no names, intentions, sites or personal data. Off anytime.',
  },
  {
    icon: 'lock',
    title: 'Verified updates',
    text: 'Every update is verified before it installs.',
  },
];

export const INTENZONE_WHATS_NEW = [
  {
    title: 'Startup & background',
    icon: 'zap',
    items: [
      'Start at sign-in now runs quietly in the background (with your global blocks active) and shows a bottom-right "Welcome back" card instead of opening over your screen.',
      'Turning off Start at sign-in now succeeds cleanly even if an older elevated startup entry needs admin rights to delete.',
      'IntenZone opens maximized by default and stays maximized when restored from the tray or a nudge.',
    ],
  },
  {
    title: 'Reliability',
    icon: 'shield',
    items: [
      'Opening or using IntenZone itself always counts as focus during a session and never pauses credits or resets your streak.',
      'Dismissing a blocked-site card with X suppresses repeat notices for that domain (and subdomain redirects) for 10 minutes, with fixed card and close-button alignment.',
    ],
  },
  {
    title: 'Design',
    icon: 'sparkles',
    items: [
      'Wider 3-column rule layouts on Confirm Session and Zone Editor with tighter lists to reduce scrolling.',
      'Vertically centered text and cursor across input fields, and a transparent logo mark without the dark background tile.',
      'Removed blocked apps from the interface while keeping site blocking and rewarded apps/sites unchanged.',
    ],
  },
  {
    title: 'Privacy',
    icon: 'eye-off',
    items: [
      'Personal data, intentions, zones and activity history stay local on your PC.',
      'The Privacy Notice (v1.5), EULA (v1.4) and Terms (v1.3) explain update checks, optional anonymous usage statistics, background running and the temporary local proxy in plain language.',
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
    title: 'No administrator rights for normal use',
    text: 'IntenZone runs with normal user rights and temporarily uses the per-user Windows system proxy while blocking. It does not request elevation for auto-start, recovery or updates. One-time cleanup of DNS or certificate state left by an older version may need an explicit administrator migration. Use it on a device you own or are authorised to manage.',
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
    title: 'No extra tools needed',
    text: 'IntenZone 1.0.2 handles setup on its own. Nothing else needs to be installed first.',
  },
  {
    icon: 'trash',
    title: 'Uninstall is manual - and documented',
    text: 'Quit IntenZone, delete the app and its local data folder, and remove any IntenZone auto-start or temporary proxy-recovery entry. The Privacy Notice walks through each step.',
  },
];

export const INTENZONE_FAQS = [
  {
    q: 'Is IntenZone really free?',
    a: 'Yes. IntenZone 1.0.2 is free for personal, non-commercial use under the End User License Agreement. There is no account, subscription or advertising. Focus coins (called credits in the app) are a local engagement mechanic with no monetary value and cannot be bought.',
  },
  {
    q: 'Does IntenZone see my browsing history?',
    a: 'No. IntenZone records the domain or app that holds the foreground, plus how long it held it, in a local folder on your PC. It never sends that history to us. There is no advertising and no third-party analytics. By default IntenZone sends minimal anonymous usage statistics (a random install ID, app version, active days, focus session start/end and explicit tray quits), which you can switch off during onboarding or in Profile → Privacy. The only other outbound traffic is an update check that sends the current app version, and an optional download from GitHub if you choose to update.',
  },
  {
    q: 'Why does IntenZone change my system proxy?',
    a: 'While blocking is active, IntenZone runs a local filtering proxy on 127.0.0.1 and temporarily points the Windows per-user system proxy at it. This needs normal user rights, not administrator rights. It does not change adapter DNS settings, does not ask you to turn off browser Secure DNS, and does not decrypt HTTPS traffic. If you already have a system proxy or PAC, it asks permission and restores your exact settings when it closes.',
  },
  {
    q: 'Will it work on macOS, Linux or my phone?',
    a: 'No. IntenZone 1.0.2 is a Windows desktop app for Windows 10 and 11. Other platforms are not supported today.',
  },
  {
    q: 'How do focus coins and leisure work?',
    a: 'Each focused minute on your chosen work apps and sites earns one focus coin. Leisure costs two coins per minute, so a 15-minute break costs 30 coins. Coins can only be earned by staying on your work during a focus session; they cannot be bought. When a leisure block ends, a two-minute grace period runs before blocking returns automatically. Ending leisure early does not refund coins already spent.',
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
    a: 'Quit IntenZone from the tray menu. Delete the app and its local data folder, turn off any IntenZone auto-start entry, and remove any temporary IntenZone proxy-recovery entry. If an older version installed the IntenzoneCA certificate, remove that too. Full steps are in the Privacy Notice.',
  },
];

export const INTENZONE_SYSTEM_CHANGES = [
  {
    icon: 'globe',
    title: 'Temporary system proxy while IntenZone runs',
    text: 'While blocking is active, IntenZone runs a local filtering proxy on 127.0.0.1 and temporarily sets the Windows per-user system proxy to it. It checks destination hostnames against your block list and tunnels allowed sites without decrypting HTTPS. Your original proxy settings are restored when IntenZone closes.',
  },
  {
    icon: 'lock',
    title: 'No certificate interception',
    text: 'IntenZone does not install a root certificate or decrypt HTTPS traffic. Browser Secure DNS stays enabled. Blocked HTTPS sites show the browser error page.',
  },
  {
    icon: 'key',
    title: 'Normal user rights',
    text: 'IntenZone does not need administrator rights for normal blocking, proxy recovery, auto-start or updates. It does not bypass UAC or elevate itself. One-time cleanup of old DNS/certificate state may require an explicit administrator migration.',
  },
  {
    icon: 'refresh',
    title: 'Optional auto-start and recovery',
    text: '“Start IntenZone at sign-in” is off by default. If IntenZone closes unexpectedly, a built-in helper restores your original proxy settings when it next runs.',
  },
];
