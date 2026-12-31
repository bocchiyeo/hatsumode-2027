export type GenderOption = 'female' | 'male' | 'unspecified';
export type BloodTypeOption = 'A' | 'B' | 'O' | 'AB' | 'unspecified';

export interface BirthInput {
  /** Strictly formatted YYYY-MM-DD */
  birthDate: string;
  gender: GenderOption;
  bloodType: BloodTypeOption;
}

export interface ParsedBirthDate {
  year: number;
  month: number;
  day: number;
}

export interface RisshunResolution {
  calendarYear: number;
  effectiveYear: number;
  isBeforeRisshun: boolean;
  risshunDay: number;
  showRisshunNotice: boolean;
}

export type NineStarNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
export type FiveElement = 'water' | 'earth' | 'wood' | 'metal' | 'fire';
export type OuterDirection = 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW';
export type DirectionKey = OuterDirection | 'CENTER';

export interface NineStarMeta {
  number: NineStarNumber;
  kanji: string;
  romaji: string;
  english: string;
  element: FiveElement;
  elementKanji: string;
  colorHex: string;
  rank2027: number;
  palace2027: DirectionKey;
  palaceKanji: string;
  palaceRomaji: string;
  theme2027: string;
  summary2027: string;
  advice2027: string;
}

export type PalaceStatus = 'kippoi' | 'unlucky' | 'neutral' | 'center';

export interface PalaceCell {
  direction: DirectionKey;
  labelEn: string;
  labelKanji: string;
  angleDeg: number;
  palaceKanji: string;
  palaceRomaji: string;
  star: NineStarNumber;
  starKanji: string;
  starRomaji: string;
  starEnglish: string;
  element: FiveElement;
  elementKanji: string;
  status: PalaceStatus;
  relationToUser: 'soshou_helps' | 'soshou_drains' | 'hiwa' | 'sokoku' | 'self' | 'center';
  tags: string[];
  reason: string;
  universalUnlucky: string[];
  personalUnlucky: string[];
  isEhoSector: boolean;
}

export interface NineStarProfile extends NineStarMeta {
  palaceBoard: PalaceCell[];
  kippoiDirections: PalaceCell[];
  unluckyDirections: PalaceCell[];
  isHappoFusagari: boolean;
  risshun: RisshunResolution;
}

export type EtoAffinityKind =
  | 'toshi'
  | 'sango'
  | 'shigo'
  | 'chu'
  | 'gai'
  | 'ha'
  | 'balanced';

export interface EtoProfile {
  stemIndex: number;
  stemKanji: string;
  stemRomaji: string;
  stemElement: FiveElement;
  stemPolarity: 'Yang' | 'Yin';
  branchIndex: number;
  branchKanji: string;
  branchRomaji: string;
  animalEn: string;
  animalKanji: string;
  fullKanji: string;
  fullRomaji: string;
  sexagenaryIndex: number;
  affinity2027: {
    kind: EtoAffinityKind;
    badgeKanji: string;
    badgeRomaji: string;
    title: string;
    rating: number; // 1 to 5
    summary: string;
    advice: string;
  };
}

export type YakudoshiStage = 'none' | 'mae' | 'hon' | 'taiyaku' | 'ato' | 'skipped';

export interface YakudoshiResult {
  kazoeDoshi: number;
  gender: GenderOption;
  stage: YakudoshiStage;
  stageKanji: string;
  stageRomaji: string;
  title: string;
  isKanreki: boolean;
  summary: string;
  yakuyokeTips: string[];
  earlyBirthNote: string | null;
}

export interface SaikyoRankResult {
  zodiacKey: ZodiacKey;
  zodiacName: string;
  zodiacKanji: string;
  zodiacSymbol: string;
  zodiacElement: 'Fire' | 'Earth' | 'Air' | 'Water';
  bloodType: Exclude<BloodTypeOption, 'unspecified'>;
  etoBranchKanji: string;
  etoAnimalEn: string;
  rank: number; // 1..576
  total: 576;
  percentileLabel: string;
  headline: string;
  commentary: string;
}

export type ZodiacKey =
  | 'aries'
  | 'taurus'
  | 'gemini'
  | 'cancer'
  | 'leo'
  | 'virgo'
  | 'libra'
  | 'scorpio'
  | 'sagittarius'
  | 'capricorn'
  | 'aquarius'
  | 'pisces';

export type FortuneTier =
  | 'daikichi'
  | 'chukichi'
  | 'shokichi'
  | 'kichi'
  | 'suekichi'
  | 'kyo'
  | 'daikyo';

export interface OmikujiClause {
  key: 'wish' | 'love' | 'study' | 'commerce' | 'health' | 'travel' | 'lost' | 'awaited';
  labelEn: string;
  labelKanji: string;
  labelRomaji: string;
  text: string;
}

export interface OmikujiTierMeta {
  tier: FortuneTier;
  kanji: string;
  romaji: string;
  english: string;
  baseWeight: number;
  accentHex: string;
  badgeBgHex: string;
  isUnlucky: boolean;
  etiquetteNote: string;
}

export interface OmikujiSlip {
  tier: FortuneTier;
  tierMeta: OmikujiTierMeta;
  stickNumber: number; // 1..100
  variantSeed: number; // 0..9999
  isOfficial: boolean;
  verseLines: string[];
  verseTranslationNote: string;
  summary: string;
  clauses: OmikujiClause[];
  luckyColor: { name: string; kanji: string; hex: string };
  luckyItem: { name: string; note: string };
  luckyDirection: { label: string; kanji: string; note: string };
  probabilityOddsPct: number;
}

export type LuckyDayCategory =
  | 'super'
  | 'tenshanichi'
  | 'tsuchinotomi'
  | 'ichiryumanbaibi'
  | 'toranohi'
  | 'minohi';

export interface LuckyDayEntry {
  date: string; // 2027-MM-DD
  month: number;
  day: number;
  weekday: string;
  categories: LuckyDayCategory[];
  badges: string[];
  title: string;
  bestFor: string;
  caveat?: string;
  isTopPick?: boolean;
  isHoliday?: string;
}

export interface CompatibilityResult {
  personA: { birthDate: string; eto: EtoProfile; star: NineStarMeta };
  personB: { birthDate: string; eto: EtoProfile; star: NineStarMeta };
  score: number; // 0..100
  headline: string;
  tierLabel: string;
  etoRelation: {
    kanji: string;
    romaji: string;
    label: string;
    tone: 'great' | 'good' | 'balanced' | 'caution';
    explanation: string;
  };
  elementRelation: {
    kanji: string;
    romaji: string;
    label: string;
    tone: 'great' | 'good' | 'caution';
    explanation: string;
  };
  advice2027: string;
  sharedLuckyActivity: string;
}

export interface Full2027Profile {
  input: BirthInput;
  parsedDate: ParsedBirthDate;
  nineStar: NineStarProfile;
  eto: EtoProfile;
  yakudoshi: YakudoshiResult;
  zodiac: {
    key: ZodiacKey;
    name: string;
    kanji: string;
    symbol: string;
    element: 'Fire' | 'Earth' | 'Air' | 'Water';
  };
  saikyoRank: SaikyoRankResult | null;
  weightBreakdown: Record<FortuneTier, number>;
  eho2027: {
    direction: string;
    kanji: string;
    angleDeg: number;
    note: string;
  };
}

export interface StoredDraw {
  id: string;
  createdAt: string;
  input: BirthInput;
  slip: OmikujiSlip;
  tied: boolean;
  tiedAt?: string;
}

export interface SharePayload {
  b: string; // birthDate YYYY-MM-DD
  g: GenderOption;
  t: BloodTypeOption;
  r: FortuneTier;
  s: number; // stickNumber 1..100
  v: number; // variantSeed 0..9999
  o: boolean; // isOfficial
}
