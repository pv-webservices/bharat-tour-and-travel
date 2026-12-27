import { instagram, profile, site } from './site';
import type { Service } from './services';

const businessId = `${site.url}/#business`;

export const businessSchema = {
  '@type': 'TravelAgency',
  '@id': businessId,
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon-512.png`,
  image: `${site.url}/og-image.jpg`,
  description: 'Taxi rentals, car rentals, tempo travellers and chauffeur-driven travel from Bhopal.',
  telephone: site.phones.map((phone) => phone.href.replace('tel:', '')),
  sameAs: [instagram, profile.link],
  hasMap: profile.link,
  geo: { '@type': 'GeoCoordinates', latitude: profile.latitude, longitude: profile.longitude },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    telephone: site.phones[0].href.replace('tel:', ''),
    hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' },
  },
  email: site.email,
  areaServed: [{ '@type': 'City', name: 'Bhopal' }, { '@type': 'Country', name: 'India' }],
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
};

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: `${site.url}/`,
  name: site.name,
  inLanguage: 'en-IN',
  publisher: { '@id': businessId },
};

export const breadcrumbSchema = (crumbs: { label: string; href: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ label: 'Home', href: '/' }, ...crumbs].map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.label,
    item: new URL(crumb.href, site.url).href,
  })),
});

export const serviceSchema = (service: Service, description: string) => ({
  '@type': 'Service',
  name: `${service.title} in Bhopal`,
  serviceType: service.title,
  description,
  url: `${site.url}/services/${service.slug}`,
  provider: { '@id': businessId },
  areaServed: { '@type': 'City', name: 'Bhopal' },
});

export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

/** Escapes "<" so content can never close the surrounding script tag. */
export const toJsonLd = (graph: object[]) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
