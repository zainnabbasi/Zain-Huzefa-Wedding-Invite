export const DEFAULT_GUEST_GREETING = 'Dear Friends & Family';

const MAX_GUEST_NAME_LENGTH = 80;

/**
 * Extracts an optional personalized guest greeting from URL query parameters
 * (?to=..., ?g=..., or ?guest=...), falling back to "Dear Friends & Family".
 */
export function parseGuestName(search: string): string {
  if (!search) {
    return DEFAULT_GUEST_GREETING;
  }

  try {
    const params = new URLSearchParams(search);
    const raw =
      params.get('to') ?? params.get('g') ?? params.get('guest') ?? '';

    const normalized = raw
      .replace(/[\r\n\t]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (!normalized) {
      return DEFAULT_GUEST_GREETING;
    }

    if (normalized.length > MAX_GUEST_NAME_LENGTH) {
      return `${normalized.slice(0, MAX_GUEST_NAME_LENGTH - 1).trimEnd()}…`;
    }

    return normalized;
  } catch {
    return DEFAULT_GUEST_GREETING;
  }
}

/**
 * Checks whether the URL requests skipping straight past the envelope gate
 * (e.g., ?autostart=1 or ?open=1).
 */
export function shouldAutoOpen(search: string): boolean {
  if (!search) {
    return false;
  }
  try {
    const params = new URLSearchParams(search);
    return params.get('autostart') === '1' || params.get('open') === '1';
  } catch {
    return false;
  }
}

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalRemainingMs: number;
  isCompleted: boolean;
  isCelebrationWindow: boolean;
}

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = 60 * MS_PER_SECOND;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;
// 48-hour celebration window covering both 15 Jan (Nikah & Baraat) and 16 Jan (Walima)
const CELEBRATION_WINDOW_MS = 48 * MS_PER_HOUR;

/**
 * Computes time remaining until the Nikah Ceremony (ISO timestamp with timezone offset).
 */
export function computeCountdown(
  targetIso: string,
  nowMs: number,
): CountdownState {
  const targetMs = Date.parse(targetIso);
  if (Number.isNaN(targetMs)) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalRemainingMs: 0,
      isCompleted: true,
      isCelebrationWindow: false,
    };
  }

  const diff = targetMs - nowMs;

  if (diff <= 0) {
    const elapsed = Math.abs(diff);
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalRemainingMs: 0,
      isCompleted: true,
      isCelebrationWindow: elapsed < CELEBRATION_WINDOW_MS,
    };
  }

  const days = Math.floor(diff / MS_PER_DAY);
  const hours = Math.floor((diff % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((diff % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((diff % MS_PER_MINUTE) / MS_PER_SECOND);

  return {
    days,
    hours,
    minutes,
    seconds,
    totalRemainingMs: diff,
    isCompleted: false,
    isCelebrationWindow: false,
  };
}

export function padTwo(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}
