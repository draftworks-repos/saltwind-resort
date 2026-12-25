import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addDaysISO,
  buildPexelsSrcSet,
  buildWeb3FormsPayload,
  filterStays,
  formatINR,
  isPastDate,
  validateRoomBooking,
  validateTableBooking,
} from './booking';
import { STAYS } from '../data/resort';

test('formatINR formats Indian rupee amounts properly', () => {
  assert.equal(formatINR(12500), '₹12,500');
  assert.equal(formatINR(980), '₹980');
  assert.equal(formatINR(142000), '₹1,42,000');
});

test('isPastDate blocks past dates and allows today or future', () => {
  assert.equal(isPastDate('2026-12-24', '2026-12-25'), true);
  assert.equal(isPastDate('2026-12-25', '2026-12-25'), false);
  assert.equal(isPastDate('2026-12-26', '2026-12-25'), false);
});

test('addDaysISO advances dates cleanly', () => {
  assert.equal(addDaysISO('2026-12-25', 2), '2026-12-27');
});

test('buildPexelsSrcSet emits width variants for Pexels URLs', () => {
  const url =
    'https://images.pexels.com/photos/12437962/pexels-photo-12437962.jpeg?auto=compress&cs=tinysrgb&w=2400';
  const srcSet = buildPexelsSrcSet(url, [640, 1280]);
  assert.equal(
    srcSet,
    'https://images.pexels.com/photos/12437962/pexels-photo-12437962.jpeg?auto=compress&cs=tinysrgb&w=640 640w, https://images.pexels.com/photos/12437962/pexels-photo-12437962.jpeg?auto=compress&cs=tinysrgb&w=1280 1280w',
  );
  assert.equal(buildPexelsSrcSet('https://example.com/photo.jpg'), '');
});

test('filterStays narrows by guest count and maximum price', () => {
  const family = filterStays(STAYS, { minGuests: 4, maxPrice: 35000 });
  assert.equal(family.length, 2);
  assert.ok(family.every((s) => s.maxGuests >= 4 && s.pricePerNight <= 35000));

  const budget = filterStays(STAYS, { minGuests: 2, maxPrice: 13000 });
  assert.equal(budget.length, 2);
});

test('validateRoomBooking rejects past dates, bad ranges, and invalid contact fields', () => {
  const errs = validateRoomBooking(
    {
      checkIn: '2026-12-20',
      checkOut: '2026-12-19',
      guests: '2',
      stayName: 'Sea Breeze Cottage',
      name: 'A',
      phone: '123',
      email: 'not-an-email',
    },
    '2026-12-25',
  );
  assert.ok(errs.checkIn);
  assert.ok(errs.checkOut);
  assert.ok(errs.name);
  assert.ok(errs.phone);
  assert.ok(errs.email);

  const validErrs = validateRoomBooking(
    {
      checkIn: '2026-12-26',
      checkOut: '2026-12-28',
      guests: '2',
      stayName: 'Sea Breeze Cottage',
      name: 'Aanya Mehta',
      phone: '+91 98200 11223',
      email: 'aanya@example.com',
    },
    '2026-12-25',
  );
  assert.deepEqual(validErrs, {});
});

test('validateTableBooking rejects past dates and accepts valid requests', () => {
  const bad = validateTableBooking(
    {
      date: '2026-12-24',
      time: '',
      guests: '0',
      name: '',
      phone: '42',
    },
    '2026-12-25',
  );
  assert.ok(bad.date);
  assert.ok(bad.time);
  assert.ok(bad.guests);
  assert.ok(bad.name);
  assert.ok(bad.phone);

  const ok = validateTableBooking(
    {
      date: '2026-12-27',
      time: '7:30 PM',
      guests: '4',
      name: 'Rohan Kulkarni',
      phone: '9876543210',
    },
    '2026-12-25',
  );
  assert.deepEqual(ok, {});
});

test('buildWeb3FormsPayload includes access key, honeypot, and descriptive subject', () => {
  const payload = buildWeb3FormsPayload('table', 'demo-key', {
    date: '2026-12-27',
    time: '8:00 PM',
    guests: '2',
    name: 'Tara',
    phone: '+91 90000 00000',
    botcheck: '',
  });
  assert.equal(payload.access_key, 'demo-key');
  assert.equal(payload.botcheck, '');
  assert.match(payload.subject, /Table request/);
});
