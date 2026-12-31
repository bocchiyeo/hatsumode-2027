import type { ParsedBirthDate, RisshunResolution } from './types';

/**
 * Astronomical Risshun (立春, start of spring) days in JST for 1900–2027.
 * Verified via apparent solar longitude = 315° (Jean Meeus).
 * Most years fall on Feb 4; Feb 3 occurs in 2021 & 2025, and Feb 5 occurs in
 * 38 years across 1902–1984.
 */
const FEB_3_RISSHUN_YEARS = new Set<number>([
  1897, 2021, 2025, 2029, 2033, 2037, 2041, 2045, 2049, 2053, 2057, 2061,
  2065, 2069, 2073, 2077, 2081, 2085, 2089, 2093, 2097,
]);

const FEB_5_RISSHUN_YEARS = new Set<number>([
  1902, 1903, 1904, 1906, 1907, 1908, 1910, 1911, 1912, 1914, 1915, 1916,
  1919, 1920, 1923, 1924, 1927, 1928, 1931, 1932, 1935, 1936, 1939, 1940,
  1943, 1944, 1947, 1948, 1951, 1952, 1956, 1960, 1964, 1968, 1972, 1976,
  1980, 1984,
]);

export function getRisshunDay(year: number): number {
  if (FEB_3_RISSHUN_YEARS.has(year)) return 3;
  if (FEB_5_RISSHUN_YEARS.has(year)) return 5;
  return 4;
}

/**
 * Parses YYYY-MM-DD strictly as integers to avoid UTC/local timezone shifts.
 * Rejects leading/trailing whitespace so inputs always match `<input type="date">`.
 */
export function parseBirthDateStrict(birthDate: string): ParsedBirthDate {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDate);
  if (!match) {
    throw new Error(`Invalid birthDate format: "${birthDate}". Expected YYYY-MM-DD.`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (year < 1900 || year > 2027) {
    throw new Error(`Birth year ${year} is out of supported range (1900–2027).`);
  }
  if (month < 1 || month > 12) {
    throw new Error(`Invalid birth month: ${month}.`);
  }
  const maxDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  if (day < 1 || day > maxDay) {
    throw new Error(`Invalid day ${day} for ${year}-${String(month).padStart(2, '0')}.`);
  }

  return { year, month, day };
}

export function isValidBirthDate(birthDate: string): boolean {
  try {
    parseBirthDateStrict(birthDate);
    return true;
  } catch {
    return false;
  }
}

export const MIN_BIRTH_YEAR = 1900;
export const MAX_BIRTH_YEAR = 2027;

/** Returns the exact number of days in a calendar month using UTC to avoid timezone shifts. */
export function daysInMonth(year: number, month: number): number {
  const clampedMonth = Math.min(12, Math.max(1, Math.trunc(month)));
  return new Date(Date.UTC(Math.trunc(year), clampedMonth, 0)).getUTCDate();
}

/** Clamps year (1900 to 2027), month (1 to 12), and day (1 to daysInMonth) into YYYY-MM-DD. */
export function formatClampedIsoDate(year: number, month: number, day: number): string {
  const y = Math.min(MAX_BIRTH_YEAR, Math.max(MIN_BIRTH_YEAR, Math.trunc(year)));
  const m = Math.min(12, Math.max(1, Math.trunc(month)));
  const maxD = daysInMonth(y, m);
  const d = Math.min(maxD, Math.max(1, Math.trunc(day)));
  return `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

/** Safely parses a YYYY-MM-DD string into integer parts, falling back cleanly if malformed. */
export function parseSafeYmd(iso: string): ParsedBirthDate {
  try {
    return parseBirthDateStrict(iso);
  } catch {
    return { year: 1999, month: 5, day: 14 };
  }
}

/**
 * Resolves the effective Nine Star Ki (九星気学) birth year using 立春 (Risshun).
 * Anyone born between Jan 1 and the day before Risshun belongs to the preceding year's star.
 */
export function resolveRisshunYear(birthDate: string): RisshunResolution {
  const { year, month, day } = parseBirthDateStrict(birthDate);
  const risshunDay = getRisshunDay(year);
  const isBeforeRisshun = month === 1 || (month === 2 && day < risshunDay);
  const effectiveYear = isBeforeRisshun ? year - 1 : year;
  const showRisshunNotice = month === 1 || (month === 2 && day <= risshunDay);

  return {
    calendarYear: year,
    effectiveYear,
    isBeforeRisshun,
    risshunDay,
    showRisshunNotice,
  };
}
