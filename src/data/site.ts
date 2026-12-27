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
  email: 'bharattourandtravelsbhopal@gmail.com',
  address: {
    street: 'P5, Quality Paradise Colony, Near Danish Square, Kolar Road, Kolar',
    locality: 'Bhopal',
    region: 'Madhya Pradesh',
    postalCode: '462042',
    country: 'IN',
  },
} as const;

export const fullAddress = `${site.address.street}, ${site.address.locality} – ${site.address.postalCode}, ${site.address.region}, India`;

/** The Google Business Profile: its share link, pin position and place id. */
export const profile = { link: 'https://maps.app.goo.gl/i98BxPYZVrsjhPoi6', latitude: 23.1653933, longitude: 77.4268631, cid: '14963390077641996185' };

export const mapLink = profile.link;
export const mapEmbed = `https://www.google.com/maps?cid=${profile.cid}&z=16&output=embed`;

export const instagram = 'https://www.instagram.com/bharattourandtravelss/';

/** Confirmed by the client: help with travel emergencies and plans at any hour. */
export const support = { hours: '24/7', title: '24/7 support for travel emergencies and plans' };

export const credit = { name: 'Sitecraf', url: 'https://sitecraf.com/' };

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about-us' },
  { label: 'Services', href: '/services', hasServices: true },
  { label: 'Our Fleet', href: '/our-fleet' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
];
