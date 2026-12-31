import { EARTHLY_BRANCHES } from './eto';
import { parseBirthDateStrict } from './risshun';
import type { BloodTypeOption, SaikyoRankResult, ZodiacKey } from './types';

export interface ZodiacMeta {
  key: ZodiacKey;
  name: string;
  kanji: string;
  symbol: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  /** 2027 Jupiter transit favorability score (H1 Leo → H2 Virgo) */
  score2027: number;
}

export const ZODIAC_LIST: ZodiacMeta[] = [
  { key: 'aries', name: 'Aries', kanji: '牡羊座', symbol: '♈', element: 'Fire', score2027: 88 },
  { key: 'taurus', name: 'Taurus', kanji: '牡牛座', symbol: '♉', element: 'Earth', score2027: 86 },
  { key: 'gemini', name: 'Gemini', kanji: '双子座', symbol: '♊', element: 'Air', score2027: 72 },
  { key: 'cancer', name: 'Cancer', kanji: '蟹座', symbol: '♋', element: 'Water', score2027: 68 },
  { key: 'leo', name: 'Leo', kanji: '獅子座', symbol: '♌', element: 'Fire', score2027: 94 },
  { key: 'virgo', name: 'Virgo', kanji: '乙女座', symbol: '♍', element: 'Earth', score2027: 95 },
  { key: 'libra', name: 'Libra', kanji: '天秤座', symbol: '♎', element: 'Air', score2027: 76 },
  { key: 'scorpio', name: 'Scorpio', kanji: '蠍座', symbol: '♏', element: 'Water', score2027: 66 },
  { key: 'sagittarius', name: 'Sagittarius', kanji: '射手座', symbol: '♐', element: 'Fire', score2027: 90 },
  { key: 'capricorn', name: 'Capricorn', kanji: '山羊座', symbol: '♑', element: 'Earth', score2027: 82 },
  { key: 'aquarius', name: 'Aquarius', kanji: '水瓶座', symbol: '♒', element: 'Air', score2027: 64 },
  { key: 'pisces', name: 'Pisces', kanji: '魚座', symbol: '♓', element: 'Water', score2027: 70 },
];

const BLOOD_TYPES: Array<Exclude<BloodTypeOption, 'unspecified'>> = ['A', 'B', 'O', 'AB'];

const BLOOD_2027_WEIGHT: Record<Exclude<BloodTypeOption, 'unspecified'>, number> = {
  O: 8,
  B: 6,
  AB: 5,
  A: 4,
};

const BRANCH_2027_WEIGHT: Record<number, number> = {
  3: 48, // 卯 Sangō
  11: 46, // 亥 Sangō
  6: 44, // 午 Shigō
  7: 34, // 未 Year sign
  2: 26, // 寅
  4: 24, // 辰
  5: 25, // 巳
  8: 22, // 申
  9: 21, // 酉
  10: 11, // 戌 Ha/Kei
  0: 9, // 子 Gai
  1: 6, // 丑 Chū
};

export function getWesternZodiac(birthDate: string): ZodiacMeta {
  const { month, day } = parseBirthDateStrict(birthDate);
  const md = month * 100 + day;

  if (md >= 321 && md <= 419) return ZODIAC_LIST[0]; // Aries
  if (md >= 420 && md <= 520) return ZODIAC_LIST[1]; // Taurus
  if (md >= 521 && md <= 621) return ZODIAC_LIST[2]; // Gemini
  if (md >= 622 && md <= 722) return ZODIAC_LIST[3]; // Cancer
  if (md >= 723 && md <= 822) return ZODIAC_LIST[4]; // Leo
  if (md >= 823 && md <= 922) return ZODIAC_LIST[5]; // Virgo
  if (md >= 923 && md <= 1023) return ZODIAC_LIST[6]; // Libra
  if (md >= 1024 && md <= 1122) return ZODIAC_LIST[7]; // Scorpio
  if (md >= 1123 && md <= 1221) return ZODIAC_LIST[8]; // Sagittarius
  if (md >= 1222 || md <= 119) return ZODIAC_LIST[9]; // Capricorn
  if (md >= 120 && md <= 218) return ZODIAC_LIST[10]; // Aquarius
  return ZODIAC_LIST[11]; // Pisces
}

/** Simple deterministic integer hash for collision-free tiebreaking across 576 tuples. */
function tupleHash(zIdx: number, bIdx: number, tIdx: number): number {
  let x = (zIdx + 1) * 73856093 ^ (bIdx + 1) * 19349663 ^ (tIdx + 1) * 83492791;
  x ^= x >>> 13;
  x = Math.imul(x, 0x5bd1e995);
  x ^= x >>> 15;
  return (x >>> 0) % 1000;
}

const RANK_LOOKUP: Map<string, number> = (() => {
  const entries: Array<{ key: string; score: number; tie: number }> = [];
  ZODIAC_LIST.forEach((z, zIdx) => {
    for (let bIdx = 0; bIdx < 12; bIdx++) {
      BLOOD_TYPES.forEach((bt, tIdx) => {
        const microSynergy = ((zIdx * 7 + bIdx * 5 + tIdx * 11) % 19) * 0.4;
        const score =
          z.score2027 +
          BRANCH_2027_WEIGHT[bIdx] +
          BLOOD_2027_WEIGHT[bt] +
          microSynergy +
          tupleHash(zIdx, bIdx, tIdx) * 0.008;
        entries.push({
          key: `${z.key}|${bIdx}|${bt}`,
          score,
          tie: tupleHash(zIdx, bIdx, tIdx),
        });
      });
    }
  });

  entries.sort((a, b) => b.score - a.score || b.tie - a.tie || a.key.localeCompare(b.key));
  const map = new Map<string, number>();
  entries.forEach((item, idx) => map.set(item.key, idx + 1));
  return map;
})();

export function calculateSaikyoRank2027(
  birthDate: string,
  bloodType: BloodTypeOption
): SaikyoRankResult | null {
  if (bloodType === 'unspecified') return null;

  const { year } = parseBirthDateStrict(birthDate);
  const branchIndex = ((year - 4) % 12 + 12) % 12;
  const branch = EARTHLY_BRANCHES[branchIndex];
  const zodiac = getWesternZodiac(birthDate);
  const key = `${zodiac.key}|${branchIndex}|${bloodType}`;
  const rank = RANK_LOOKUP.get(key) ?? 288;

  const topPercent = Math.min(100, Math.max(1, Math.ceil((rank / 576) * 100)));
  const percentileLabel = `Top ${topPercent}%`;

  let headline = 'Steady New Year Momentum';
  let commentary = `With Jupiter moving from Leo into Virgo in 2027, ${zodiac.name} × ${branch.animalEn} × Type ${bloodType} finds rhythm through steady effort and warm alliances.`;

  if (rank <= 48) {
    headline = 'Top-Tier 2027 Fortune Combination!';
    commentary = `A dazzling Reiwa 9 TV-style ranking! 2027’s Fire-Earth tailwind lifts ${zodiac.name} × ${branch.animalEn} × Type ${bloodType} into prime visibility and timely opportunities.`;
  } else if (rank <= 160) {
    headline = 'Bright Tailwinds Across the Year';
    commentary = `Upper-tier luck in 2027. Embrace the first half for creative visibility and the second half to lock in lasting rewards for ${zodiac.name} × ${branch.animalEn} × Type ${bloodType}.`;
  } else if (rank <= 340) {
    headline = 'Balanced Year: Effort Multiplies Luck';
    commentary = `Right in the harmonious middle of the 576 combinations. ${zodiac.name} × ${branch.animalEn} × Type ${bloodType} shines by pairing curiosity with clean follow-through.`;
  } else if (rank <= 480) {
    headline = 'Quiet Builder: Strong Late Harvest';
    commentary = `Modest early rank means fewer distractions. Focus on inner craft and supportive friendships, as 2027 rewards ${zodiac.name} × ${branch.animalEn} × Type ${bloodType} with durable growth.`;
  } else {
    headline = 'Hidden Gem: Patience Wins 2027';
    commentary = `Low-ranking combinations in Japan’s New Year TV charts are the classic "reset & comeback" arc! Treat 2027 gently and lean into your lucky days and Kippōi.`;
  }

  return {
    zodiacKey: zodiac.key,
    zodiacName: zodiac.name,
    zodiacKanji: zodiac.kanji,
    zodiacSymbol: zodiac.symbol,
    zodiacElement: zodiac.element,
    bloodType,
    etoBranchKanji: branch.kanji,
    etoAnimalEn: branch.animalEn,
    rank,
    total: 576,
    percentileLabel,
    headline,
    commentary,
  };
}
