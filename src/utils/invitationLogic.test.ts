import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_GUEST_GREETING,
  computeCountdown,
  padTwo,
  parseGuestName,
  shouldAutoOpen,
} from './invitationLogic';

const NIKAH_ISO = '2027-01-15T10:00:00+05:30';

test('parseGuestName falls back to Dear Friends & Family when no params provided', () => {
  assert.equal(parseGuestName(''), DEFAULT_GUEST_GREETING);
  assert.equal(parseGuestName('?foo=bar'), DEFAULT_GUEST_GREETING);
  assert.equal(parseGuestName('?to=%20%20'), DEFAULT_GUEST_GREETING);
});

test('parseGuestName reads ?to=, ?g=, and ?guest= in priority order', () => {
  assert.equal(
    parseGuestName('?to=Tariq+Bhai+%26+Family'),
    'Tariq Bhai & Family',
  );
  assert.equal(parseGuestName('?g=Amina%20Khala'), 'Amina Khala');
  assert.equal(parseGuestName('?guest=Dr.+Farhan'), 'Dr. Farhan');
  assert.equal(
    parseGuestName('?to=Salman+Chacha&g=Ignored'),
    'Salman Chacha',
  );
});

test('parseGuestName normalizes whitespace and truncates overly long strings', () => {
  assert.equal(
    parseGuestName('?to=Aisha%0A%09%20%20Begum'),
    'Aisha Begum',
  );
  const longName = 'A'.repeat(120);
  const parsed = parseGuestName(`?to=${longName}`);
  assert.equal(parsed.length, 80);
  assert.ok(parsed.endsWith('…'));
});

test('shouldAutoOpen recognizes autostart=1 and open=1 flags', () => {
  assert.equal(shouldAutoOpen(''), false);
  assert.equal(shouldAutoOpen('?to=Guest'), false);
  assert.equal(shouldAutoOpen('?autostart=1'), true);
  assert.equal(shouldAutoOpen('?to=Guest&open=1'), true);
  assert.equal(shouldAutoOpen('?autostart=0'), false);
});

test('computeCountdown calculates exact days, hours, minutes, seconds before Nikah IST', () => {
  // Exactly 10 days, 5 hours, 30 minutes, 15 seconds before 2027-01-15T10:00:00+05:30
  const targetMs = Date.parse(NIKAH_ISO);
  const offsetMs =
    ((10 * 24 + 5) * 60 * 60 + 30 * 60 + 15) * 1000;
  const result = computeCountdown(NIKAH_ISO, targetMs - offsetMs);

  assert.equal(result.days, 10);
  assert.equal(result.hours, 5);
  assert.equal(result.minutes, 30);
  assert.equal(result.seconds, 15);
  assert.equal(result.isCompleted, false);
  assert.equal(result.isCelebrationWindow, false);
});

test('computeCountdown handles exact Nikah moment and celebration window gracefully', () => {
  const targetMs = Date.parse(NIKAH_ISO);
  const atNikah = computeCountdown(NIKAH_ISO, targetMs);
  assert.equal(atNikah.isCompleted, true);
  assert.equal(atNikah.isCelebrationWindow, true);
  assert.equal(atNikah.days, 0);

  // 24 hours later (during Walima day) is still in celebration window
  const onWalimaDay = computeCountdown(
    NIKAH_ISO,
    targetMs + 24 * 60 * 60 * 1000,
  );
  assert.equal(onWalimaDay.isCompleted, true);
  assert.equal(onWalimaDay.isCelebrationWindow, true);

  // 5 days later is post-wedding
  const postWedding = computeCountdown(
    NIKAH_ISO,
    targetMs + 5 * 24 * 60 * 60 * 1000,
  );
  assert.equal(postWedding.isCompleted, true);
  assert.equal(postWedding.isCelebrationWindow, false);
});

test('padTwo pads single digits and clamps negatives', () => {
  assert.equal(padTwo(0), '00');
  assert.equal(padTwo(7), '07');
  assert.equal(padTwo(23), '23');
  assert.equal(padTwo(142), '142');
  assert.equal(padTwo(-3), '00');
});
