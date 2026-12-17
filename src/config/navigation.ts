/** Primary navigation (labels are i18n keys under `nav`). */
export const primaryNav = [
  { key: 'treatments', href: '/massage-therapy' },
  { key: 'acupuncture', href: '/acupuncture' },
  { key: 'story', href: '/practitioners' },
  { key: 'gifts', href: '/gift-certificates' },
  { key: 'visit', href: '/contact' },
] as const;

export const footerExplore = [
  { key: 'massageTherapy', href: '/massage-therapy' },
  { key: 'acupuncture', href: '/acupuncture' },
  { key: 'practitioners', href: '/practitioners' },
  { key: 'gifts', href: '/gift-certificates' },
  { key: 'faq', href: '/etiquette-faq' },
  { key: 'contact', href: '/contact' },
  { key: 'bookPage', href: '/book' },
  { key: 'careers', href: '/careers' },
] as const;

export const legalNav = [
  { key: 'privacy', href: '/privacy' },
  { key: 'terms', href: '/terms' },
] as const;
