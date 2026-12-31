import { calculateEto } from './eto';
import { calculateNineStarProfile } from './kyusei';
import { computeOmikujiWeights } from './omikuji';
import { parseBirthDateStrict } from './risshun';
import { calculateSaikyoRank2027, getWesternZodiac } from './saikyoRank';
import { calculateYakudoshi2027 } from './yakudoshi';
import type { BirthInput, Full2027Profile } from './types';

export function computeFull2027Profile(input: BirthInput): Full2027Profile {
  const parsedDate = parseBirthDateStrict(input.birthDate);
  const nineStar = calculateNineStarProfile(input.birthDate);
  const eto = calculateEto(input.birthDate);
  const yakudoshi = calculateYakudoshi2027(input.birthDate, input.gender);
  const z = getWesternZodiac(input.birthDate);
  const saikyoRank = calculateSaikyoRank2027(input.birthDate, input.bloodType);
  const weightBreakdown = computeOmikujiWeights(nineStar.rank2027, eto.affinity2027.rating);

  return {
    input,
    parsedDate,
    nineStar,
    eto,
    yakudoshi,
    zodiac: {
      key: z.key,
      name: z.name,
      kanji: z.kanji,
      symbol: z.symbol,
      element: z.element,
    },
    saikyoRank,
    weightBreakdown,
    eho2027: {
      direction: 'NNW slightly North',
      kanji: '北北西やや北',
      angleDeg: 345,
      note: 'Because 2027’s Heavenly Stem is 丁 (Hinoto), face 345° (15° west of due North) for Setsubun Ehōmaki and Ehō-mairi shrine visits.',
    },
  };
}

export * from './types';
export * from './risshun';
export * from './kyusei';
export * from './eto';
export * from './yakudoshi';
export * from './saikyoRank';
export * from './omikuji';
export * from './kaiunCalendar';
export * from './compatibility';
export * from './shareCodec';
