import { site } from './site.ts';

/**
 * Build a wa.me link carrying a pre-filled message.
 * @param {string} message
 * @param {string} [number]
 */
export function whatsappUrl(message, number = site.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const generalEnquiry = () =>
  whatsappUrl(`Hello ${site.name}, I would like to enquire about a journey. Please share availability and estimated pricing.`);

export const vehicleEnquiry = (vehicle) =>
  whatsappUrl(
    `Hello ${site.name}, I would like to enquire about a vehicle.\n\nVehicle: ${vehicle}\n\nPlease share availability and estimated pricing.`,
  );

export const serviceEnquiry = (service) =>
  whatsappUrl(
    `Hello ${site.name}, I would like to enquire about ${service}.\n\nPlease share availability and estimated pricing.`,
  );
