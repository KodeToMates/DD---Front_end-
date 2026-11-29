/**
 * Global Color & Card Theme Constants for DataLive Intelligence.
 * All tokens map to CSS custom properties defined in `app/globals.css`.
 */

export type CardThemeKey = 'teal' | 'light';

export const CARD_COLOR_VARS = {
  teal: {
    bg: 'var(--card-teal-bg)',
    surface: 'var(--card-teal-surface)',
    overlay: 'var(--card-teal-overlay)',
    text: 'var(--card-teal-text)',
    textMuted: 'var(--card-teal-text-muted)',
    border: 'var(--card-teal-border)',
    borderFlagship: 'var(--card-teal-border-flagship)',
    borderHover: 'var(--card-teal-border-hover)',
    divider: 'var(--card-teal-divider)',
    accent: 'var(--card-teal-accent)',
    accentBright: 'var(--card-teal-accent-bright)',
    check: 'var(--card-teal-check)',
    hoverBg: 'var(--card-teal-hover-bg)',
    shadow: 'var(--card-teal-shadow)',
  },
  light: {
    bg: 'var(--card-light-bg)',
    badgeBg: 'var(--card-light-badge-bg)',
    border: 'var(--card-light-border)',
    borderHover: 'var(--card-light-border-hover)',
    divider: 'var(--card-light-divider)',
    heading: 'var(--card-light-heading)',
    body: 'var(--card-light-body)',
    muted: 'var(--card-light-muted)',
    check: 'var(--card-light-check)',
    link: 'var(--card-light-link)',
    linkHover: 'var(--card-light-link-hover)',
  },
} as const;

export interface SkillCardThemeClasses {
  container: string;
  ambientGlow: string;
  iconContainer: string;
  useItemIconBg: boolean;
  badge: string;
  useItemBadgeColor: boolean;
  title: string;
  skillText: string;
  checkIcon: string;
  footerDivider: string;
  footerLabel: string;
  ctaLink: string;
}

/**
 * Class presets for alternating cards in SkillsSection ("The Data & Automation Skills We Bring to Your Team").
 * - `teal`: Matches ServicesMatrix at rest, smoothly swaps to `light` on card hover
 * - `light`: Existing white card at rest, smoothly swaps to `teal` on card hover
 */
export const CARD_THEME_VARIANTS: Record<CardThemeKey, SkillCardThemeClasses> = {
  teal: {
    container:
      'relative overflow-hidden bg-card-teal-bg text-card-teal-text border-card-teal-border shadow-card-teal hover:bg-card-light-bg hover:text-card-light-heading hover:border-card-light-border-hover hover:shadow-xl',
    ambientGlow:
      'pointer-events-none absolute -top-24 -right-24 w-64 h-64 bg-white/10 blur-3xl rounded-full opacity-100 group-hover:opacity-0 transition-opacity duration-300',
    iconContainer:
      'bg-white border-white/30 shadow-xs group-hover:bg-card-light-badge-bg group-hover:border-card-light-border transition-colors duration-300',
    useItemIconBg: false,
    badge:
      'bg-white/15 text-card-teal-accent border-white/25 group-hover:bg-card-light-badge-bg group-hover:text-card-light-link-hover group-hover:border-card-light-border transition-colors duration-300',
    useItemBadgeColor: false,
    title: 'text-card-teal-text group-hover:text-card-light-heading transition-colors duration-300',
    skillText: 'text-white/90 group-hover:text-card-light-body transition-colors duration-300',
    checkIcon: 'text-card-teal-check group-hover:text-card-light-check transition-colors duration-300',
    footerDivider:
      'border-card-teal-divider group-hover:border-card-light-divider transition-colors duration-300',
    footerLabel:
      'text-card-teal-accent group-hover:text-card-light-muted transition-colors duration-300',
    ctaLink:
      'text-white group-hover:text-card-light-link group-hover:hover:text-card-light-link-hover transition-colors duration-300',
  },
  light: {
    container:
      'relative overflow-hidden bg-card-light-bg text-card-light-heading border-card-light-border shadow-xs hover:bg-card-teal-bg hover:text-card-teal-text hover:border-card-teal-border-hover hover:shadow-card-teal',
    ambientGlow:
      'pointer-events-none absolute -top-24 -right-24 w-64 h-64 bg-white/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300',
    iconContainer:
      'transition-colors duration-300 group-hover:bg-white group-hover:border-white/30',
    useItemIconBg: true,
    badge:
      'transition-colors duration-300 group-hover:bg-white/15 group-hover:text-card-teal-accent group-hover:border-white/25',
    useItemBadgeColor: true,
    title: 'text-card-light-heading group-hover:text-card-teal-text transition-colors duration-300',
    skillText: 'text-card-light-body group-hover:text-white/90 transition-colors duration-300',
    checkIcon: 'text-card-light-check group-hover:text-card-teal-check transition-colors duration-300',
    footerDivider:
      'border-card-light-divider group-hover:border-card-teal-divider transition-colors duration-300',
    footerLabel:
      'text-card-light-muted group-hover:text-card-teal-accent transition-colors duration-300',
    ctaLink:
      'text-card-light-link group-hover:text-white group-hover:hover:text-card-teal-accent transition-colors duration-300',
  },
};

/**
 * Shared class tokens for ServicesMatrix ("Enterprise Data Engineering & Intelligent Automation").
 */
export const ENTERPRISE_SERVICE_CARD_THEME = {
  cardBase: 'bg-card-teal-bg text-card-teal-text shadow-card-teal',
  flagshipBorder: 'border-card-teal-border-flagship ring-1 ring-white/25',
  defaultBorder: 'border-card-teal-border',
  dimOverlay: 'bg-card-teal-overlay/55',
  ambientGlow: 'bg-white/10 blur-3xl',
  headerDivider: 'border-card-teal-divider',
  iconBox: 'bg-white border-white/30',
  eyebrow: 'text-card-teal-accent',
  flagshipBadge: 'bg-white/15 text-card-teal-text border-white/25',
  flagshipIcon: 'text-card-teal-accent-bright',
  sectionLabel: 'text-card-teal-accent',
  deliverableCard: 'bg-white/10 border-card-teal-divider text-white/90',
  deliverableCheck: 'text-card-teal-check',
  footerDivider: 'border-card-teal-divider',
  primaryCta: 'bg-white hover:bg-card-teal-hover-bg text-card-teal-bg',
  secondaryCta: 'border-white/30 bg-white/10 hover:bg-white/20 text-card-teal-text',
  blueprintPanel: 'bg-card-teal-surface/80 border-card-teal-divider text-card-teal-text',
  blueprintBadge: 'text-card-teal-accent',
  stepCircle: 'bg-white/15 border-card-teal-border text-card-teal-accent',
  trustPositive: 'text-card-teal-check',
  trustClockIcon: 'text-card-teal-accent',
} as const;

/**
 * Resolves the alternating card theme key by index:
 * 1st (0) -> teal, 2nd (1) -> light, 3rd (2) -> teal, continuing in checkerboard pattern.
 */
export function getAlternatingCardThemeKey(index: number): CardThemeKey {
  return index % 2 === 0 ? 'teal' : 'light';
}

/**
 * Returns the resolved theme key and class preset for a card at the given index.
 */
export function getSkillCardTheme(index: number): { key: CardThemeKey } & SkillCardThemeClasses {
  const key = getAlternatingCardThemeKey(index);
  return {
    key,
    ...CARD_THEME_VARIANTS[key],
  };
}
