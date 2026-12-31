import { isValidBirthDate } from './risshun';
import { TIER_ORDER } from './omikuji';
import type { BloodTypeOption, FortuneTier, GenderOption, SharePayload } from './types';

const VALID_GENDERS = new Set<GenderOption>(['female', 'male', 'unspecified']);
const VALID_BLOOD = new Set<BloodTypeOption>(['A', 'B', 'O', 'AB', 'unspecified']);
const VALID_TIERS = new Set<FortuneTier>(TIER_ORDER);

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(input: string): string {
  const padLen = (4 - (input.length % 4)) % 4;
  const b64 = input.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat(padLen);
  const binary = atob(b64);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function encodeSharePayload(payload: SharePayload): string {
  return toBase64Url(JSON.stringify(payload));
}

export function decodeSharePayload(encoded: string): SharePayload | null {
  try {
    if (!encoded || encoded.length > 512) return null;
    const raw = JSON.parse(fromBase64Url(encoded)) as Partial<SharePayload>;
    if (!raw || typeof raw !== 'object') return null;
    if (typeof raw.b !== 'string' || !isValidBirthDate(raw.b)) return null;
    if (!raw.g || !VALID_GENDERS.has(raw.g)) return null;
    if (!raw.t || !VALID_BLOOD.has(raw.t)) return null;
    if (!raw.r || !VALID_TIERS.has(raw.r)) return null;
    if (typeof raw.s !== 'number' || !Number.isInteger(raw.s) || raw.s < 1 || raw.s > 100) {
      return null;
    }
    if (typeof raw.v !== 'number' || !Number.isInteger(raw.v) || raw.v < 0 || raw.v > 9999) {
      return null;
    }
    if (typeof raw.o !== 'boolean') {
      return null;
    }
    return {
      b: raw.b,
      g: raw.g,
      t: raw.t,
      r: raw.r,
      s: raw.s,
      v: raw.v,
      o: raw.o,
    };
  } catch {
    return null;
  }
}

export function buildShareUrl(payload: SharePayload): string {
  const token = encodeSharePayload(payload);
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#kuji=${token}`;
}

export function readSharePayloadFromHash(hash: string): SharePayload | null {
  const match = /^#?kuji=([A-Za-z0-9_-]+)$/.exec(hash.trim());
  if (!match) return null;
  return decodeSharePayload(match[1]);
}
