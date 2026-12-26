/** Journey enquiry rules, shared by the browser form and the tests. No DOM, no imports. */
export const FIELD_ERRORS = {
  pickup: 'Enter a pickup location.',
  destination: 'Enter a destination.',
  date: 'Choose a travel date.',
  datePast: 'Choose today or a later date.',
  vehicle: 'Choose a vehicle type.',
};

/** Local calendar date as YYYY-MM-DD (toISOString would give the UTC day). */
export function toIsoDate(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** Returns a map of field name to error message; empty when the enquiry is valid. */
export function validateEnquiry(values, today = toIsoDate(new Date())) {
  const missing = ['pickup', 'destination', 'date', 'vehicle'].filter((key) => !values[key]?.trim());
  const errors = Object.fromEntries(missing.map((key) => [key, FIELD_ERRORS[key]]));
  const isPast = !errors.date && values.date < today;
  return isPast ? { ...errors, date: FIELD_ERRORS.datePast } : errors;
}

export function buildEnquiryMessage(values, businessName) {
  const extras = [
    values.name?.trim() && `Name: ${values.name.trim()}`,
    values.notes?.trim() && `Notes: ${values.notes.trim()}`,
  ].filter(Boolean);

  return [
    `Hello ${businessName}, I would like to enquire about a journey.`,
    `Pickup: ${values.pickup.trim()}`,
    `Destination: ${values.destination.trim()}`,
    `Travel Date: ${formatDate(values.date)}`,
    `Vehicle: ${values.vehicle}`,
    ...extras,
    'Please share availability and estimated pricing.',
  ].join('\n\n');
}
