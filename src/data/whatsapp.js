import { site } from './site.ts';

/** Digits only, international format, as wa.me requires. */
export const normalizeNumber = (number) => String(number).replace(/\D/g, '');

/**
 * Build a wa.me link carrying a pre-filled message.
 * @param {string} message
 * @param {string} [number]
 */
export function whatsappUrl(message, number = site.whatsapp) {
  return `https://wa.me/${normalizeNumber(number)}?text=${encodeURIComponent(message)}`;
}

const CLOSING = 'Please share availability and estimated pricing.';
const greet = (topic) => `Hello ${site.name}, I would like to enquire about ${topic}.`;

export const vehicleEnquiry = (vehicle) => whatsappUrl(`${greet('a vehicle')}\n\nVehicle: ${vehicle}\n\n${CLOSING}`);

export const supportEnquiry = () => whatsappUrl(`Hello ${site.name}, I need help with my travel plans.`);

/** Enquiry from a page: what it is about, and which page it came from. */
export const pageEnquiry = ({ topic, page }) => whatsappUrl(`${greet(topic)} (From the ${page} page)\n\n${CLOSING}`);
