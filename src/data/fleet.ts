import type { ImageMetadata } from 'astro';
import sedan from '../assets/img/fleet/fleet-sedan.webp';
import wagonr from '../assets/img/fleet/fleet-wagonr.webp';
import ertiga from '../assets/img/fleet/fleet-ertiga.webp';
import innova from '../assets/img/fleet/fleet-innova.webp';
import crysta from '../assets/img/fleet/fleet-crysta.webp';
import traveller17 from '../assets/img/fleet/fleet-traveller-17.webp';
import traveller26 from '../assets/img/fleet/fleet-traveller-26.webp';

export const categories = [
  { id: 'all', label: 'All Vehicles' },
  { id: 'hatchback', label: 'Hatchback' },
  { id: 'sedan', label: 'Sedan' },
  { id: 'muv', label: 'MUV' },
  { id: 'premium-muv', label: 'Premium MUV' },
  { id: 'tempo-traveller', label: 'Tempo Traveller' },
] as const;

export type CategoryId = Exclude<(typeof categories)[number]['id'], 'all'>;

export interface Vehicle {
  id: string;
  name: string;
  category: CategoryId;
  rate: number;
  minKm: number;
  /** Seating as published on the client's existing website; omitted where it was not published. */
  seats?: string;
  blurb: string;
  image: ImageMetadata;
  alt: string;
  /** Shown in the homepage "All Vehicles" view. */
  featured?: boolean;
}

export const fleet: Vehicle[] = [
  { id: 'sedan', name: 'Sedan (Dzire / Aura)', category: 'sedan', rate: 12, minKm: 250, seats: '4 + driver', featured: true, image: sedan, alt: 'White Maruti Suzuki Dzire sedan', blurb: 'A comfortable everyday choice for city runs, airport drops and trips for up to four.' },
  { id: 'wagon-r', name: 'Wagon R', category: 'hatchback', rate: 10, minKm: 250, seats: '4 + driver', image: wagonr, alt: 'White Maruti Suzuki Wagon R hatchback', blurb: 'Compact and easy in traffic, with the lowest per-kilometre rate in the fleet.' },
  { id: 'ertiga', name: 'Ertiga', category: 'muv', rate: 14, minKm: 250, seats: '6 + driver', featured: true, image: ertiga, alt: 'White Maruti Suzuki Ertiga MUV', blurb: 'Three rows for families who want to travel together in one car.' },
  { id: 'innova', name: 'Innova', category: 'muv', rate: 15, minKm: 250, seats: '6 + driver', image: innova, alt: 'White Toyota Innova MUV', blurb: 'A roomy, familiar favourite for longer outstation drives.' },
  { id: 'innova-crysta', name: 'Innova Crysta', category: 'premium-muv', rate: 17, minKm: 250, featured: true, image: crysta, alt: 'White Toyota Innova Crysta premium MUV', blurb: 'Our premium MUV, suited to business travel, weddings and long family journeys.' },
  { id: 'traveller-17', name: '17-Seater Traveller', category: 'tempo-traveller', rate: 24, minKm: 300, seats: '17 + driver', featured: true, image: traveller17, alt: 'White 17-seater tempo traveller', blurb: 'One vehicle for the whole group, with room for luggage on the way.' },
  { id: 'traveller-26', name: '26-Seater Traveller', category: 'tempo-traveller', rate: 32, minKm: 300, seats: '26 passengers', image: traveller26, alt: 'White 26-seater tempo traveller minibus', blurb: 'For larger pilgrimages, wedding parties and team travel.' },
];

export const vehicleById = (id: string): Vehicle => {
  const vehicle = fleet.find((item) => item.id === id);
  if (!vehicle) throw new Error(`Unknown vehicle id: ${id}`);
  return vehicle;
};

export const categoryLabel = (id: CategoryId) => categories.find((c) => c.id === id)!.label;

/** Published minimum daily fare: rate × minimum kilometres. */
export const minimumFare = (v: Vehicle) => v.rate * v.minKm;

export const inr = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;
