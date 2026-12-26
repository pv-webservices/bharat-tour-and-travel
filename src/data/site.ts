/** Single source of truth for business details. Edit here; every page updates. */
export const site = {
  name: 'Bharat Tour and Travels',
  url: 'https://bharattourstravels.com',
  city: 'Bhopal, Madhya Pradesh',
  /** Short location for the phone top bar. */
  area: 'Kolar Road',
  whatsapp: '918252235529',
  phones: [
    { label: '+91 82522 35529', href: 'tel:+918252235529' },
    { label: '+91 97523 12785', href: 'tel:+919752312785' },
  ],
  address: {
    street: 'P5, Quality Paradise Colony, Near Danish Square, Kolar Road, Kolar',
    locality: 'Bhopal',
    region: 'Madhya Pradesh',
    postalCode: '462042',
    country: 'IN',
  },
} as const;

export const fullAddress = `${site.address.street}, ${site.address.locality} – ${site.address.postalCode}, ${site.address.region}, India`;

const mapQuery = encodeURIComponent(
  `${site.address.street}, ${site.address.locality} ${site.address.postalCode}, ${site.address.region}`,
);
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
export const mapEmbed = `https://www.google.com/maps?q=${mapQuery}&z=15&output=embed`;

export const credit = { name: 'Sitecraf', url: 'https://sitecraf.com/' };

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about-us' },
  { label: 'Services', href: '/services', hasServices: true },
  { label: 'Our Fleet', href: '/our-fleet' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
];
