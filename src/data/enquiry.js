/** Journey enquiry rules, shared by the browser form and the tests. No DOM, no imports. */
export const FIELD_ERRORS = {
  pickup: 'Enter a pickup location.',
  destination: 'Enter a destination.',
  date: 'Choose a travel date.',
  datePast: 'Choose today or a later date.',
  vehicle: 'Choose a vehicle type.',
};

/** [minimum, maximum] characters for the typed fields. */
export const LIMITS = { pickup: [2, 120], destination: [2, 120], name: [0, 80], notes: [0, 600] };

export const FIELD_ORDER = ['pickup', 'destination', 'date', 'vehicle', 'name', 'notes'];

export const SUMMARY_ERROR = 'Please check the highlighted fields. Your details have been kept.';

/** Local calendar date as YYYY-MM-DD (toISOString would give the UTC day). */
export function toIsoDate(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/** True only for a real calendar day written as YYYY-MM-DD. */
function isIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  return toIsoDate(new Date(year, month - 1, day)) === value;
}

export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function fieldError(name, value, today) {
  const text = value.trim();
  if (name === 'vehicle') return text ? '' : FIELD_ERRORS.vehicle;
  if (name === 'date') {
    if (!isIsoDate(value)) return FIELD_ERRORS.date;
    return value < today ? FIELD_ERRORS.datePast : '';
  }
  const [min, max] = LIMITS[name];
  if (text.length < min) return text ? `Use at least ${min} characters.` : FIELD_ERRORS[name];
  return text.length > max ? `Keep this to ${max} characters or fewer.` : '';
}

/** Returns a map of field name to error message; empty when the enquiry is valid. */
export function validateEnquiry(values, today = toIsoDate(new Date())) {
  return Object.fromEntries(
    FIELD_ORDER.map((name) => [name, fieldError(name, values[name] ?? '', today)]).filter(([, message]) => message),
  );
}

export function buildEnquiryMessage(values, businessName, page) {
  const extras = [
    values.name?.trim() && `Name: ${values.name.trim()}`,
    values.notes?.trim() && `Notes: ${values.notes.trim()}`,
  ].filter(Boolean);

  return [
    `Hello ${businessName}, I would like to enquire about a journey.${page ? ` (From the ${page} page)` : ''}`,
    `Pickup: ${values.pickup.trim()}`,
    `Destination: ${values.destination.trim()}`,
    `Travel Date: ${formatDate(values.date)}`,
    `Vehicle: ${values.vehicle}`,
    ...extras,
    'Please share availability and estimated pricing.',
  ].join('\n\n');
}
