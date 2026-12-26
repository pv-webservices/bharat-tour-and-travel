import test from 'node:test';
import assert from 'node:assert/strict';
import { validateEnquiry, buildEnquiryMessage, formatDate, toIsoDate, FIELD_ERRORS } from '../src/data/enquiry.js';

const valid = { pickup: 'Bhopal', destination: 'Ujjain', date: '2027-01-10', vehicle: 'Ertiga' };
const today = '2026-12-26';

test('accepts a complete enquiry', () => {
  assert.deepEqual(validateEnquiry(valid, today), {});
});

test('reports every empty or blank field', () => {
  const errors = validateEnquiry({ pickup: '  ', destination: '', date: '', vehicle: '' }, today);
  assert.deepEqual(Object.keys(errors).sort(), ['date', 'destination', 'pickup', 'vehicle']);
});

test('rejects a past date but accepts today', () => {
  assert.equal(validateEnquiry({ ...valid, date: '2026-12-25' }, today).date, FIELD_ERRORS.datePast);
  assert.deepEqual(validateEnquiry({ ...valid, date: today }, today), {});
});

test('builds the message in the agreed format', () => {
  assert.equal(
    buildEnquiryMessage(valid, 'Bharat Tour and Travels'),
    'Hello Bharat Tour and Travels, I would like to enquire about a journey.\n\nPickup: Bhopal\n\nDestination: Ujjain\n\nTravel Date: 10 January 2027\n\nVehicle: Ertiga\n\nPlease share availability and estimated pricing.',
  );
});

test('enforces lengths and real dates on programmatic values', () => {
  const errors = validateEnquiry({ ...valid, pickup: 'a', destination: 'x'.repeat(121), date: '2027-02-30', name: 'n'.repeat(81), notes: 'n'.repeat(601) }, today);
  assert.deepEqual(Object.keys(errors), ['pickup', 'destination', 'date', 'name', 'notes']);
  assert.equal(validateEnquiry({ ...valid, date: 'tomorrow' }, today).date, FIELD_ERRORS.date);
});

test('names the source page when given', () => {
  assert.match(buildEnquiryMessage(valid, 'X', 'Contact'), /journey\. \(From the Contact page\)/);
});

test('includes name and notes only when given', () => {
  const message = buildEnquiryMessage({ ...valid, name: 'Asha', notes: ' 2 bags ' }, 'X');
  assert.match(message, /Name: Asha\n\nNotes: 2 bags/);
  assert.doesNotMatch(buildEnquiryMessage({ ...valid, notes: '  ' }, 'X'), /Notes/);
});

test('formats dates in the local calendar', () => {
  assert.equal(formatDate('2027-03-01'), '1 March 2027');
  assert.equal(toIsoDate(new Date(2027, 2, 1, 0, 5)), '2027-03-01');
});
