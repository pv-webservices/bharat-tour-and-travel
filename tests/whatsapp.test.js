import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeNumber, pageEnquiry, vehicleEnquiry, whatsappUrl } from '../src/data/whatsapp.js';

const text = (url) => new URL(url).searchParams.get('text');

test('normalises the number to digits only', () => {
  assert.equal(normalizeNumber('+91 (82522) 35-529'), '918252235529');
  assert.match(whatsappUrl('Hi'), /^https:\/\/wa\.me\/918252235529\?text=Hi$/);
});

test('encodes the message safely', () => {
  const message = 'A & B? #1\n<script> ₹10 "quoted"';
  const url = whatsappUrl(message);
  assert.equal(text(url), message);
  assert.doesNotMatch(url, /[ <>"#\n]/);
});

test('names the topic and source page', () => {
  assert.equal(
    text(pageEnquiry({ topic: 'an airport transfer', page: 'Airport Transfers' })),
    'Hello Bharat Tour and Travels, I would like to enquire about an airport transfer. (From the Airport Transfers page)\n\nPlease share availability and estimated pricing.',
  );
  assert.match(text(vehicleEnquiry('Ertiga')), /Vehicle: Ertiga/);
});
