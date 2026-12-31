import { parseBirthDateStrict } from './risshun';
import type { EtoAffinityKind, EtoProfile, FiveElement } from './types';

export const HEAVENLY_STEMS: Array<{
  kanji: string;
  romaji: string;
  element: FiveElement;
  polarity: 'Yang' | 'Yin';
}> = [
  { kanji: '甲', romaji: 'Kinoe', element: 'wood', polarity: 'Yang' },
  { kanji: '乙', romaji: 'Kinoto', element: 'wood', polarity: 'Yin' },
  { kanji: '丙', romaji: 'Hinoe', element: 'fire', polarity: 'Yang' },
  { kanji: '丁', romaji: 'Hinoto', element: 'fire', polarity: 'Yin' },
  { kanji: '戊', romaji: 'Tsuchinoe', element: 'earth', polarity: 'Yang' },
  { kanji: '己', romaji: 'Tsuchinoto', element: 'earth', polarity: 'Yin' },
  { kanji: '庚', romaji: 'Kanoe', element: 'metal', polarity: 'Yang' },
  { kanji: '辛', romaji: 'Kanoto', element: 'metal', polarity: 'Yin' },
  { kanji: '壬', romaji: 'Mizunoe', element: 'water', polarity: 'Yang' },
  { kanji: '癸', romaji: 'Mizunoto', element: 'water', polarity: 'Yin' },
];

export const EARTHLY_BRANCHES: Array<{
  kanji: string;
  romaji: string;
  animalEn: string;
  animalKanji: string;
}> = [
  { kanji: '子', romaji: 'Ne', animalEn: 'Rat', animalKanji: '鼠' },
  { kanji: '丑', romaji: 'Ushi', animalEn: 'Ox', animalKanji: '牛' },
  { kanji: '寅', romaji: 'Tora', animalEn: 'Tiger', animalKanji: '虎' },
  { kanji: '卯', romaji: 'U', animalEn: 'Rabbit', animalKanji: '兎' },
  { kanji: '辰', romaji: 'Tatsu', animalEn: 'Dragon', animalKanji: '龍' },
  { kanji: '巳', romaji: 'Mi', animalEn: 'Snake', animalKanji: '蛇' },
  { kanji: '午', romaji: 'Uma', animalEn: 'Horse', animalKanji: '馬' },
  { kanji: '未', romaji: 'Hitsuji', animalEn: 'Goat', animalKanji: '羊' },
  { kanji: '申', romaji: 'Saru', animalEn: 'Monkey', animalKanji: '猿' },
  { kanji: '酉', romaji: 'Tori', animalEn: 'Rooster', animalKanji: '鶏' },
  { kanji: '戌', romaji: 'Inu', animalEn: 'Dog', animalKanji: '犬' },
  { kanji: '亥', romaji: 'I', animalEn: 'Boar', animalKanji: '猪' },
];

const AFFINITY_2027: Record<
  number,
  {
    kind: EtoAffinityKind;
    badgeKanji: string;
    badgeRomaji: string;
    title: string;
    rating: number;
    summary: string;
    advice: string;
  }
> = {
  // 未 (Goat): Year Sign
  7: {
    kind: 'toshi',
    badgeKanji: '年男・年女',
    badgeRomaji: 'Toshiotoko / Toshionna',
    title: 'Your Own Zodiac Year',
    rating: 4,
    summary:
      '2027 is the Year of the Goat (丁未), aligning directly with your birth branch. It brings a surge of personal visibility, renewed identity, and meaningful milestones.',
    advice:
      'Pace your bright fire energy. Visit a shrine early in January to honor your guardian year and avoid burnout.',
  },
  // 卯 (Rabbit): Sangō
  3: {
    kind: 'sango',
    badgeKanji: '三合',
    badgeRomaji: 'Sangō Harmony',
    title: 'Triple Alliance Tailwind',
    rating: 5,
    summary:
      'Rabbit forms a luminous Sangō (三合) triangle with Goat and Boar. In 2027, gentle diplomacy and teamwork bring surprising support and peaceful progress.',
    advice:
      'Lean into creative collaborations and trusted friends. Doors open effortlessly when you ask for help.',
  },
  // 亥 (Boar): Sangō
  11: {
    kind: 'sango',
    badgeKanji: '三合',
    badgeRomaji: 'Sangō Harmony',
    title: 'Triple Alliance Tailwind',
    rating: 5,
    summary:
      'Boar shares the auspicious Sangō (三合) bond with 2027’s Goat. Your bold forward momentum complements the year’s thoughtful fire-earth warmth.',
    advice:
      'Commit to one inspiring goal this spring. Your stamina and sincerity win loyal allies.',
  },
  // 午 (Horse): Shigō
  6: {
    kind: 'shigo',
    badgeKanji: '支合',
    badgeRomaji: 'Shigō Bond',
    title: 'Secret Six-Harmony Ally',
    rating: 5,
    summary:
      'Horse and Goat form a deeply supportive Shigō (支合) pairing: two warm-hearted signs whose instincts click naturally throughout 2027.',
    advice:
      'Trust partnerships, romance, and mentorships. Shared values turn fleeting ideas into lasting wins.',
  },
  // 丑 (Ox): Chū
  1: {
    kind: 'chu',
    badgeKanji: '冲',
    badgeRomaji: 'Chū Opposition',
    title: 'Growth Through Friction',
    rating: 2,
    summary:
      'Ox sits directly opposite Goat on the twelve-branch wheel (対冲 Chū). Plans may shift unexpectedly, nudging you out of comfortable ruts.',
    advice:
      'Double-check commitments, leave breathing room in your schedule, and treat detours as course corrections.',
  },
  // 子 (Rat): Gai
  0: {
    kind: 'gai',
    badgeKanji: '害',
    badgeRomaji: 'Gai Misalignment',
    title: 'Mindful Communication',
    rating: 2,
    summary:
      'Rat and Goat share a subtle Gai (害) angle, so well-meant words can occasionally miss their mark or stir quiet frustration.',
    advice:
      'Confirm expectations in writing, slow down in close conversations, and protect your rest.',
  },
  // 戌 (Dog): Ha / Kei
  10: {
    kind: 'ha',
    badgeKanji: '破・刑',
    badgeRomaji: 'Ha & Kei Caution',
    title: 'Test & Refine',
    rating: 2,
    summary:
      'Dog meets Goat in a Ha/Kei (破・刑) dynamic, where cracks in rushed arrangements show up quickly so you can repair what truly matters.',
    advice:
      'Avoid cutting corners or nursing stubborn pride. A small apology or recalibration saves months of friction.',
  },
};

export function calculateEtoFromYear(year: number): EtoProfile {
  const stemIndex = ((year - 4) % 10 + 10) % 10;
  const branchIndex = ((year - 4) % 12 + 12) % 12;
  const sexagenaryIndex = ((year - 4) % 60 + 60) % 60;

  const stem = HEAVENLY_STEMS[stemIndex];
  const branch = EARTHLY_BRANCHES[branchIndex];

  const affinity = AFFINITY_2027[branchIndex] ?? {
    kind: 'balanced' as const,
    badgeKanji: '平',
    badgeRomaji: 'Heijō Balance',
    title: 'Steady & Self-Directed',
    rating: 3,
    summary: `The ${branch.animalEn} (${branch.kanji}) moves neutrally alongside 2027’s Fire Goat (丁未), neither pushed nor pulled by strong zodiac friction.`,
    advice:
      'Your outcomes rest squarely in your own habits. Consistency and curiosity carry you further than luck alone.',
  };

  return {
    stemIndex,
    stemKanji: stem.kanji,
    stemRomaji: stem.romaji,
    stemElement: stem.element,
    stemPolarity: stem.polarity,
    branchIndex,
    branchKanji: branch.kanji,
    branchRomaji: branch.romaji,
    animalEn: branch.animalEn,
    animalKanji: branch.animalKanji,
    fullKanji: `${stem.kanji}${branch.kanji}`,
    fullRomaji: `${stem.romaji}-${branch.romaji}`,
    sexagenaryIndex,
    affinity2027: affinity,
  };
}

export function calculateEto(birthDate: string): EtoProfile {
  const { year } = parseBirthDateStrict(birthDate);
  return calculateEtoFromYear(year);
}
