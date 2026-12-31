import { calculateEto } from './eto';
import { calculateNineStarProfile, getElementRelation } from './kyusei';
import type { CompatibilityResult } from './types';

const SANGO_GROUPS = [
  new Set([8, 0, 4]), // Monkey, Rat, Dragon (Water)
  new Set([5, 9, 1]), // Snake, Rooster, Ox (Metal)
  new Set([2, 6, 10]), // Tiger, Horse, Dog (Fire)
  new Set([11, 3, 7]), // Boar, Rabbit, Goat (Wood)
];

const SHIGO_PAIRS: Array<[number, number]> = [
  [0, 1],
  [2, 11],
  [3, 10],
  [4, 9],
  [5, 8],
  [6, 7],
];

const CHU_PAIRS: Array<[number, number]> = [
  [0, 6],
  [1, 7],
  [2, 8],
  [3, 9],
  [4, 10],
  [5, 11],
];

const GAI_PAIRS: Array<[number, number]> = [
  [0, 7],
  [1, 6],
  [2, 5],
  [3, 4],
  [8, 11],
  [9, 10],
];

const HA_PAIRS: Array<[number, number]> = [
  [0, 9],
  [1, 4],
  [2, 11],
  [3, 6],
  [5, 8],
  [7, 10],
];

function hasPair(pairs: Array<[number, number]>, a: number, b: number): boolean {
  return pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
}

export function calculateCompatibility2027(
  birthDateA: string,
  birthDateB: string
): CompatibilityResult {
  const etoA = calculateEto(birthDateA);
  const etoB = calculateEto(birthDateB);
  const starA = calculateNineStarProfile(birthDateA);
  const starB = calculateNineStarProfile(birthDateB);

  const bA = etoA.branchIndex;
  const bB = etoB.branchIndex;

  let etoScore = 62;
  let etoRelation: CompatibilityResult['etoRelation'] = {
    kanji: '平',
    romaji: 'Heijō',
    label: 'Balanced Companions',
    tone: 'balanced',
    explanation: `${etoA.animalEn} (${etoA.branchKanji}) and ${etoB.animalEn} (${etoB.branchKanji}) meet neutrally, giving plenty of room to shape your bond by choice.`,
  };

  if (bA === bB) {
    etoScore = 76;
    etoRelation = {
      kanji: '同支',
      romaji: 'Dōshi',
      label: 'Mirroring Spirits',
      tone: 'good',
      explanation: `Sharing the ${etoA.animalEn} (${etoA.branchKanji}) branch creates instant empathy. Just remember to celebrate different paces too.`,
    };
  } else if (SANGO_GROUPS.some((g) => g.has(bA) && g.has(bB))) {
    etoScore = 92;
    etoRelation = {
      kanji: '三合',
      romaji: 'Sangō',
      label: 'Triple Alliance Harmony',
      tone: 'great',
      explanation: `${etoA.animalEn} and ${etoB.animalEn} belong to the same Sangō triangle, naturally amplifying each other’s strengths and shared ambitions.`,
    };
  } else if (hasPair(SHIGO_PAIRS, bA, bB)) {
    etoScore = 95;
    etoRelation = {
      kanji: '支合',
      romaji: 'Shigō',
      label: 'Secret Six-Harmony Bond',
      tone: 'great',
      explanation: `One of the closest pairings in the zodiac wheel! ${etoA.animalEn} and ${etoB.animalEn} instinctively balance logic and warmth.`,
    };
  } else if (hasPair(CHU_PAIRS, bA, bB)) {
    etoScore = 44;
    etoRelation = {
      kanji: '冲',
      romaji: 'Chū',
      label: 'Magnetic Opposites',
      tone: 'caution',
      explanation: `Directly opposite on the twelve-branch compass. You spark fresh perspectives in one another, though stubbornness can flare without patience.`,
    };
  } else if (hasPair(GAI_PAIRS, bA, bB)) {
    etoScore = 50;
    etoRelation = {
      kanji: '害',
      romaji: 'Gai',
      label: 'Subtle Friction',
      tone: 'caution',
      explanation: `Small misunderstandings can arise even with good intent. Clear, warm check-ins turn friction into quiet loyalty.`,
    };
  } else if (hasPair(HA_PAIRS, bA, bB)) {
    etoScore = 54;
    etoRelation = {
      kanji: '破',
      romaji: 'Ha',
      label: 'Honest Mirror',
      tone: 'caution',
      explanation: `Quick to notice blind spots in plans together. Use that honesty constructively rather than rushing decisions.`,
    };
  }

  const elRel = getElementRelation(starA.element, starB.element);
  let elScore = 68;
  let elementRelation: CompatibilityResult['elementRelation'] = {
    kanji: '比和',
    romaji: 'Hiwa',
    label: 'Kindred Elements',
    tone: 'good',
    explanation: `Both Nine Star Ki signs share ${starA.element} (${starA.elementKanji}), making your instincts feel familiar and steady.`,
  };

  if (elRel === 'soshou_helps' || elRel === 'soshou_drains') {
    elScore = 92;
    const producer = elRel === 'soshou_helps' ? starB : starA;
    const receiver = elRel === 'soshou_helps' ? starA : starB;
    elementRelation = {
      kanji: '相生',
      romaji: 'Sōshō',
      label: 'Nourishing Cycle',
      tone: 'great',
      explanation: `${producer.kanji} (${producer.element}) naturally nourishes ${receiver.kanji} (${receiver.element}), so mutual encouragement flows effortlessly.`,
    };
  } else if (elRel === 'sokoku') {
    elScore = 52;
    elementRelation = {
      kanji: '相剋',
      romaji: 'Sōkoku',
      label: 'Dynamic Tension',
      tone: 'caution',
      explanation: `${starA.element} (${starA.elementKanji}) and ${starB.element} (${starB.elementKanji}) test each other’s edges, which is great for growth when mutual respect leads.`,
    };
  }

  const bonus2027 =
    (etoA.affinity2027.rating >= 4 ? 3 : 0) + (etoB.affinity2027.rating >= 4 ? 3 : 0);
  const score = Math.min(99, Math.max(38, Math.round(etoScore * 0.56 + elScore * 0.44 + bonus2027 - 3)));

  let tierLabel = 'Steady Harmony';
  let headline = 'A Thoughtful, Balanced Pairing';
  let sharedLuckyActivity = 'Share a quiet tea or shrine walk facing NNW (Ehō 345°).';

  if (score >= 86) {
    tierLabel = 'Auspicious Match · 大吉縁';
    headline = 'Luminous 2027 Synergy';
    sharedLuckyActivity = 'Start a shared 2027 goal or travel together on a Super Lucky Day (Jul 14 or Dec 11).';
  } else if (score >= 70) {
    tierLabel = 'Warm Connection · 吉縁';
    headline = 'Natural Flow With Room to Grow';
    sharedLuckyActivity = 'Cook a seasonal meal together and celebrate each other’s wins on a Taian day.';
  } else if (score < 58) {
    tierLabel = 'Growth Pairing · 磨縁';
    headline = 'Different Rhythms, Honest Growth';
    sharedLuckyActivity = 'Give each other space when plans shift and write down appreciation once a month.';
  }

  const advice2027 =
    starA.isHappoFusagari || starB.isHappoFusagari
      ? 'With Nine Purple Fire (九紫火星) sitting at the center in 2027, keep communication transparent and avoid rushing major shared decisions. Clarity builds unshakable trust.'
      : '2027’s Yin Fire Goat (丁未) warms heartfelt conversations. Pair your different rhythms with honest listening and clear plans before spring turns to summer.';

  return {
    personA: { birthDate: birthDateA, eto: etoA, star: starA },
    personB: { birthDate: birthDateB, eto: etoB, star: starB },
    score,
    headline,
    tierLabel,
    etoRelation,
    elementRelation,
    advice2027,
    sharedLuckyActivity,
  };
}
