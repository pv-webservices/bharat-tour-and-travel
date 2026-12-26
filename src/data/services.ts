import type { ImageMetadata } from 'astro';
import carTaxi from '../assets/img/services/service-car-taxi.webp';
import tempo from '../assets/img/services/service-tempo.webp';
import airport from '../assets/img/services/service-airport.webp';
import pilgrimage from '../assets/img/services/service-pilgrimage.webp';
import group from '../assets/img/services/service-group.webp';
import corporate from '../assets/img/services/service-corporate.webp';
import wedding from '../assets/img/services/service-wedding.webp';

export interface Service {
  slug: string;
  title: string;
  short: string;
  cta: string;
  image: ImageMetadata;
  alt: string;
  /** Fills "I would like to enquire about ..." in WhatsApp. */
  enquiry: string;
  vehicles: string[];
  related: string[];
}

export const services: Service[] = [
  { slug: 'car-taxi-rentals', title: 'Car & Taxi Rentals', short: 'Chauffeur-driven cars for a day in the city or a long drive out of it.', cta: 'Book a Taxi', image: carTaxi, alt: 'White Dzire sedan parked beside a lake with the city across the water', enquiry: 'a car or taxi rental', vehicles: ['wagon-r', 'sedan', 'ertiga', 'innova', 'innova-crysta'], related: ['airport-transfers', 'corporate-travel', 'tempo-traveller'] },
  { slug: 'tempo-traveller', title: 'Tempo Traveller Rentals', short: '17 and 26-seaters that keep the whole group in one vehicle.', cta: 'See Travellers', image: tempo, alt: 'White tempo traveller on a tree-lined highway', enquiry: 'a tempo traveller rental', vehicles: ['traveller-17', 'traveller-26'], related: ['group-tours', 'pilgrimage-tours', 'wedding-transportation'] },
  { slug: 'airport-transfers', title: 'Airport Transfers', short: 'Pickup and drop planned around your flight and your luggage.', cta: 'Book Transfer', image: airport, alt: 'White sedan at an airport departures kerb', enquiry: 'an airport transfer', vehicles: ['wagon-r', 'sedan', 'ertiga', 'innova-crysta'], related: ['car-taxi-rentals', 'corporate-travel', 'group-tours'] },
  { slug: 'pilgrimage-tours', title: 'Pilgrimage Tours', short: 'Comfortable road journeys to temples and holy towns.', cta: 'Plan Your Trip', image: pilgrimage, alt: 'Carved sandstone temple with a saffron flag in morning light', enquiry: 'a pilgrimage tour', vehicles: ['ertiga', 'innova', 'traveller-17', 'traveller-26'], related: ['tempo-traveller', 'group-tours', 'car-taxi-rentals'] },
  { slug: 'group-tours', title: 'Group Tours', short: 'One plan and one vehicle for families, friends and communities.', cta: 'Plan a Group Trip', image: group, alt: 'Four friends looking out over a forested valley', enquiry: 'a group tour', vehicles: ['ertiga', 'innova', 'traveller-17', 'traveller-26'], related: ['tempo-traveller', 'pilgrimage-tours', 'wedding-transportation'] },
  { slug: 'corporate-travel', title: 'Corporate Travel', short: 'Cars for client visits, meetings, events and staff movement.', cta: 'Book Corporate Ride', image: corporate, alt: 'Business traveller in the rear seat of a chauffeur-driven car', enquiry: 'corporate travel', vehicles: ['sedan', 'innova-crysta', 'traveller-17'], related: ['airport-transfers', 'car-taxi-rentals', 'group-tours'] },
  { slug: 'wedding-transportation', title: 'Wedding Transportation', short: 'Cars and travellers for the family, the guests and the baraat.', cta: 'Plan Wedding Travel', image: wedding, alt: 'White Innova Crysta decorated with marigolds outside a wedding venue', enquiry: 'wedding transportation', vehicles: ['innova-crysta', 'sedan', 'traveller-17', 'traveller-26'], related: ['tempo-traveller', 'group-tours', 'car-taxi-rentals'] },
];

export const serviceBySlug = (slug: string): Service => {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
};
