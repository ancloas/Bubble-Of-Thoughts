export const SITE = {
  name: 'Bubble of Thoughts',
  legalName: 'Bubble of Thoughts Solutions',
  tagline: 'Your machine, on your side.',
  description:
    'Bubble of Thoughts builds tools for the problems that hurt most. Meet IntenZone, a Windows-native focus app that blocks the distractions so you can do what you intent to — and enjoy your entertainment as if you have earned it.',
  defaultUrl: 'https://bubbleofthoughts.com',
  email: 'bubbleofthoughts@outlook.com',
  locale: 'en_IN',
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/bubble-of-thoughts/',
      handle: 'Bubble of Thoughts',
      icon: 'linkedin',
    },
    {
      label: 'X',
      href: 'https://x.com/AnugrahGup430',
      handle: '@AnugrahGup430',
      icon: 'x',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/bubbleofthoughts_official/',
      handle: '@bubbleofthoughts_official',
      icon: 'instagram',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/ancloas',
      handle: 'ancloas',
      icon: 'github',
    },
  ],
} as const;

export const NAV_LINKS = [
  { label: 'Solutions', href: '/solutions/', match: '/solutions/' },
  { label: 'IntenZone', href: '/solutions/intenzone/', match: '/solutions/intenzone/' },
  { label: 'About', href: '/about/', match: '/about/' },
  { label: 'Contact', href: '/contact/', match: '/contact/' },
] as const;

/** Prefix a root-relative path with the deployment base path. */
export function withBase(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path.startsWith('/')) return `${base}/${path}`;
  return `${base}${path}`;
}

/** Absolute canonical URL for a root-relative path (already including base). */
export function canonicalUrl(path: string, site?: URL): string {
  const origin = site ?? new URL(import.meta.env.SITE || SITE.defaultUrl);
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  const full = base && !clean.startsWith(`${base}/`) && clean !== base ? `${base}${clean}` : clean;
  return new URL(full, origin.origin).href;
}

/** Strip the deployment base from a pathname for nav active-state checks. */
export function stripBase(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  let path = pathname;
  if (base && path.startsWith(base)) path = path.slice(base.length) || '/';
  if (!path.endsWith('/')) path += '/';
  return path;
}

/** True when `path` is the current section (exact or nested). */
export function isActive(pathname: string, match: string): boolean {
  const path = stripBase(pathname);
  if (match === '/solutions/') {
    // IntenZone is a child page; keep "Solutions" active only on the catalogue.
    return path === '/solutions/';
  }
  return path === match || path.startsWith(`${match}`);
}

export function formatDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
