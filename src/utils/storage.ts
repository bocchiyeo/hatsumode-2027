import { isValidBirthDate } from '../engine/risshun';
import { TIER_ORDER } from '../engine/omikuji';
import type { BloodTypeOption, FortuneTier, GenderOption, StoredDraw } from '../engine/types';

export const DRAWS_KEY = 'hatsumode_2027_draws_v1';
const AUDIO_KEY = 'hatsumode_2027_muted_v1';
export const MAX_STORED_DRAWS = 60;

const VALID_GENDERS = new Set<GenderOption>(['female', 'male', 'unspecified']);
const VALID_BLOOD = new Set<BloodTypeOption>(['A', 'B', 'O', 'AB', 'unspecified']);
const VALID_TIERS = new Set<FortuneTier>(TIER_ORDER);

function isValidStoredDraw(value: unknown): value is StoredDraw {
  if (!value || typeof value !== 'object') return false;
  const d = value as Partial<StoredDraw>;
  if (typeof d.id !== 'string' || !d.id) return false;
  if (typeof d.createdAt !== 'string' || Number.isNaN(Date.parse(d.createdAt))) return false;
  if (typeof d.tied !== 'boolean') return false;

  if (!d.input || typeof d.input !== 'object') return false;
  if (typeof d.input.birthDate !== 'string' || !isValidBirthDate(d.input.birthDate)) return false;
  if (!VALID_GENDERS.has(d.input.gender)) return false;
  if (!VALID_BLOOD.has(d.input.bloodType)) return false;

  if (!d.slip || typeof d.slip !== 'object') return false;
  if (!VALID_TIERS.has(d.slip.tier)) return false;
  if (!d.slip.tierMeta || typeof d.slip.tierMeta.kanji !== 'string') return false;
  if (typeof d.slip.stickNumber !== 'number' || d.slip.stickNumber < 1 || d.slip.stickNumber > 100) {
    return false;
  }
  if (typeof d.slip.variantSeed !== 'number' || !Number.isInteger(d.slip.variantSeed)) return false;
  if (!Array.isArray(d.slip.verseLines) || !Array.isArray(d.slip.clauses)) return false;
  if (!d.slip.luckyColor || !d.slip.luckyItem || !d.slip.luckyDirection) return false;

  return true;
}

export function sanitizeStoredDraws(raw: unknown): StoredDraw[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(isValidStoredDraw).slice(0, MAX_STORED_DRAWS);
}

export function loadStoredDraws(): StoredDraw[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(DRAWS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return sanitizeStoredDraws(parsed);
  } catch {
    return [];
  }
}

export function saveStoredDraws(draws: StoredDraw[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DRAWS_KEY, JSON.stringify(draws.slice(0, MAX_STORED_DRAWS)));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadAudioMuted(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(AUDIO_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveAudioMuted(muted: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AUDIO_KEY, muted ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
}
