import { services } from './services';
import { pageEnquiry } from './whatsapp.js';

/** "/about-us.html" and "/about-us/" both become "/about-us". */
export const normalizePath = (pathname: string) =>
  pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1');

const PAGES: Record<string, { topic: string; page: string }> = {
  '/': { topic: 'a journey from Bhopal', page: 'Home' },
  '/about-us': { topic: 'your travel services', page: 'About' },
  '/services': { topic: 'your travel services', page: 'Services' },
  '/our-fleet': { topic: 'a vehicle from your fleet', page: 'Our Fleet' },
  '/pricing': { topic: 'your per-km rates', page: 'Pricing' },
  '/contact': { topic: 'a journey', page: 'Contact' },
  '/privacy-policy': { topic: 'your services', page: 'Privacy Policy' },
};

export function pageContext(pathname: string) {
  const path = normalizePath(pathname);
  const service = services.find((item) => path === `/services/${item.slug}`);
  if (service) return { topic: service.enquiry, page: service.title };
  return PAGES[path] ?? { topic: 'a journey', page: 'website' };
}

/** WhatsApp link with a message about the page the visitor is on. */
export const pageWhatsApp = (pathname: string) => pageEnquiry(pageContext(pathname));
