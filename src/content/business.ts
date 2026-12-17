import type { Announcement, DayHours, HolidayClosure, Localized } from './types';

/**
 * Core business facts (NAP, hours, parking, links). Sourced from beautifuldayspa.com and the
 * spa's Booker (Mindbody) booking pages, December 2026. Edit here — or in the CMS once connected.
 */
export const business = {
  name: 'A Beautiful Day Spa',
  legalName: 'A Beautiful Day Spa',
  foundedYear: 2008,
  phone: {
    display: '(626) 578-9999',
    e164: '+16265789999',
  },
  /** Published as the general inquiry address on the booking site. Never used for booking/cancelling. */
  email: 'info@beautifuldayspa.com',
  address: {
    street: '965 E Colorado Blvd',
    city: 'Pasadena',
    region: 'CA',
    postalCode: '91106',
    country: 'US',
  },
  geo: { latitude: 34.1460619, longitude: -118.130506 },
  social: {
    facebook: 'https://www.facebook.com/BeautifulDaySpaPasadena/',
  },
  priceRange: '$$',
  paymentNote: {
    en: 'Cash rates are shown first. All other payment methods use the second rate.',
    es: 'Primero se muestra la tarifa en efectivo. Todos los demás métodos de pago usan la segunda tarifa.',
    'zh-CN': '先列出现金价格，其他付款方式适用第二个价格。',
  } satisfies Localized,
} as const;

/**
 * Opening hours as published on beautifuldayspa.com: Monday–Sunday, 10 AM–9 PM.
 * NOTE: the Booker "Maps and Hours" page lists 7 AM–9 PM. Owner must confirm before launch.
 */
export const openingHours: DayHours[] = [0, 1, 2, 3, 4, 5, 6].map((day) => ({ day, opens: '10:00', closes: '21:00' }));

export const holidayClosures: HolidayClosure[] = [
  {
    id: 'thanksgiving',
    name: { en: 'Thanksgiving Day', es: 'Día de Acción de Gracias', 'zh-CN': '感恩节' },
    rule: { type: 'nth-weekday', month: 11, weekday: 4, nth: 4 },
  },
  {
    id: 'christmas',
    name: { en: 'Christmas Day', es: 'Navidad', 'zh-CN': '圣诞节' },
    rule: { type: 'fixed', month: 12, day: 25 },
  },
  {
    id: 'new-years',
    name: { en: "New Year's Day", es: 'Año Nuevo', 'zh-CN': '元旦' },
    rule: { type: 'fixed', month: 1, day: 1 },
  },
];

export const parking = {
  academyLot: {
    address: '45 N Catalina Ave, Pasadena, CA 91106',
    reimbursementUsd: 3,
  },
  rearSpots: 2,
  /** Authentic parking map supplied on the existing website. */
  mapImage: '/images/parking-map.jpg',
} as const;

/**
 * Promotional announcements. The banner renders only while `active` and inside the date window.
 * The Eaton fire relief note appeared on the current site without a year — kept inactive until the
 * owner confirms whether it should run again.
 */
export const announcements: Announcement[] = [
  {
    id: 'eaton-fire-relief',
    active: false,
    startsOn: '2027-01-01',
    endsOn: '2027-01-31',
    message: {
      en: 'Throughout January, 10% of gift certificate proceeds support Eaton fire relief.',
      es: 'Durante enero, el 10 % de las ventas de certificados de regalo apoya la recuperación del incendio Eaton.',
      'zh-CN': '一月份礼券销售额的 10% 将用于支持 Eaton 山火救灾。',
    },
    link: {
      href: '/gift-certificates',
      label: { en: 'Give a gift', es: 'Regalar', 'zh-CN': '赠送礼券' },
    },
  },
];

export const mapLinks = {
  google: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('A Beautiful Day Spa, 965 E Colorado Blvd, Pasadena, CA 91106')}`,
  apple: `https://maps.apple.com/?daddr=${encodeURIComponent('965 E Colorado Blvd, Pasadena, CA 91106')}`,
  embed: `https://www.google.com/maps?q=${encodeURIComponent('A Beautiful Day Spa, 965 E Colorado Blvd, Pasadena, CA 91106')}&z=16&output=embed`,
} as const;
