import { resolveRisshunYear } from './risshun';
import type {
  DirectionKey,
  FiveElement,
  NineStarMeta,
  NineStarNumber,
  NineStarProfile,
  OuterDirection,
  PalaceCell,
} from './types';

export const NINE_STARS: Record<NineStarNumber, NineStarMeta> = {
  1: {
    number: 1,
    kanji: '一白水星',
    romaji: 'Ippaku Suisei',
    english: 'One White Water',
    element: 'water',
    elementKanji: '水',
    colorHex: '#2B5B84',
    rank2027: 2,
    palace2027: 'NW',
    palaceKanji: '乾宮',
    palaceRomaji: 'Kenkyū',
    theme2027: 'Fulfillment & Authority',
    summary2027:
      'Seated in the Northwest Palace of Heaven (乾宮), your quiet persistence turns into visible accomplishment and earned trust.',
    advice2027:
      'Step gracefully into leadership while staying humble. Listen to mentors and finish what you began in recent years.',
  },
  2: {
    number: 2,
    kanji: '二黒土星',
    romaji: 'Jikoku Dosei',
    english: 'Two Black Earth',
    element: 'earth',
    elementKanji: '土',
    colorHex: '#6B5842',
    rank2027: 3,
    palace2027: 'W',
    palaceKanji: '兌宮',
    palaceRomaji: 'Dakyū',
    theme2027: 'Harvest & Joy',
    summary2027:
      'Occupying the West Palace of Delight (兌宮), 2027 brings warmth, social gatherings, good conversation, and long-awaited rewards.',
    advice2027:
      'Savor shared meals and express gratitude openly, while keeping a mindful eye on impulse spending and loose promises.',
  },
  3: {
    number: 3,
    kanji: '三碧木星',
    romaji: 'Sanpeki Mokusei',
    english: 'Three Jade Wood',
    element: 'wood',
    elementKanji: '木',
    colorHex: '#2D6A4F',
    rank2027: 7,
    palace2027: 'NE',
    palaceKanji: '艮宮',
    palaceRomaji: 'Gonkyū',
    theme2027: 'Turning Point & Change',
    summary2027:
      'Placed in the Northeast Mountain Palace (艮宮) carrying Saiha (歳破), 2027 asks you to pause, pivot thoughtfully, and adapt to shifting terrain.',
    advice2027:
      'Avoid forcing stalled plans. Declutter old habits, respect family ties, and prepare for a cleaner path next year.',
  },
  4: {
    number: 4,
    kanji: '四緑木星',
    romaji: 'Shiroku Mokusei',
    english: 'Four Green Wood',
    element: 'wood',
    elementKanji: '木',
    colorHex: '#3C7A57',
    rank2027: 6,
    palace2027: 'S',
    palaceKanji: '離宮',
    palaceRomaji: 'Rikyū',
    theme2027: 'Spotlight & Clarity',
    summary2027:
      'Illuminated in the South Palace of Fire (離宮) with Ankensatsu (暗剣殺), hidden truths surface and your work draws wide attention.',
    advice2027:
      'Lead with transparency and emotional poise. Step back from heated debates, as your clarity shines brightest when calm.',
  },
  5: {
    number: 5,
    kanji: '五黄土星',
    romaji: 'Goō Dosei',
    english: 'Five Yellow Earth',
    element: 'earth',
    elementKanji: '土',
    colorHex: '#B88B32',
    rank2027: 9,
    palace2027: 'N',
    palaceKanji: '坎宮',
    palaceRomaji: 'Kankyū',
    theme2027: 'Winter Rest & Deep Roots',
    summary2027:
      'Entering the North Palace of Water (坎宮), this is a quiet, inward "winter" cycle: a sacred time to study, rest, and build quiet resilience.',
    advice2027:
      'Prioritize sleep, warmth, and inner nourishment. Seeds planted patiently in stillness will sprout powerfully after 2027.',
  },
  6: {
    number: 6,
    kanji: '六白金星',
    romaji: 'Roppaku Kinsei',
    english: 'Six White Metal',
    element: 'metal',
    elementKanji: '金',
    colorHex: '#5A6673',
    rank2027: 8,
    palace2027: 'SW',
    palaceKanji: '坤宮',
    palaceRomaji: 'Konkyū',
    theme2027: 'Foundation & Preparation',
    summary2027:
      'Seated in the Southwest Earth Palace (坤宮), haste gives way to steady craftsmanship, laying bedrock for the next chapter.',
    advice2027:
      'Focus on daily routines, health, and helping others without seeking applause. Quiet diligence multiplies your luck by autumn.',
  },
  7: {
    number: 7,
    kanji: '七赤金星',
    romaji: 'Shichiseki Kinsei',
    english: 'Seven Red Metal',
    element: 'metal',
    elementKanji: '金',
    colorHex: '#B5483A',
    rank2027: 4,
    palace2027: 'E',
    palaceKanji: '震宮',
    palaceRomaji: 'Shinkyū',
    theme2027: 'Dawn & Fresh Momentum',
    summary2027:
      'Rising in the East Palace of Thunder (震宮), vitality returns like morning sunlight, favoring new ideas, vocal expression, and bold starts.',
    advice2027:
      'Launch the projects you have sketched out, speak kindly before acting fast, and stay grounded against distractions.',
  },
  8: {
    number: 8,
    kanji: '八白土星',
    romaji: 'Happaku Dosei',
    english: 'Eight White Earth',
    element: 'earth',
    elementKanji: '土',
    colorHex: '#8C6B32',
    rank2027: 1,
    palace2027: 'SE',
    palaceKanji: '巽宮',
    palaceRomaji: 'Sonkyū',
    theme2027: 'Peak Fortune & Expansion',
    summary2027:
      '#1 Star of 2027! In the Southeast Palace of Wind (巽宮), connections flourish, stalled doors swing open, and goodwill travels far.',
    advice2027:
      'Say yes to collaborations, long-range plans, and trusted introductions. Your honesty is your strongest tailwind this year.',
  },
  9: {
    number: 9,
    kanji: '九紫火星',
    romaji: 'Kyūshi Kasei',
    english: 'Nine Purple Fire',
    element: 'fire',
    elementKanji: '火',
    colorHex: '#8E3B59',
    rank2027: 5,
    palace2027: 'CENTER',
    palaceKanji: '中宮',
    palaceRomaji: 'Chūgū',
    theme2027: 'Happō-fusagari · Center Review',
    summary2027:
      'At the center of the 2027 compass (中宮), you sit in your once-in-nine-years Happō-fusagari (八方塞がり): powerful yet surrounded on all sides.',
    advice2027:
      'Avoid drastic moves or reckless leaps. Tend your core foundations, reconcile past chapters, and refine your compass for 2028.',
  },
};

/** 2027 Chūgū (九紫火星 center) board in traditional South-up Lo Shu order. */
export const BOARD_2027_ORDER: DirectionKey[] = [
  'SE', 'S', 'SW',
  'E', 'CENTER', 'W',
  'NE', 'N', 'NW',
];

const DIRECTION_STAR_2027: Record<DirectionKey, NineStarNumber> = {
  SE: 8,
  S: 4,
  SW: 6,
  E: 7,
  CENTER: 9,
  W: 2,
  NE: 3,
  N: 5,
  NW: 1,
};

const DIRECTION_META: Record<
  DirectionKey,
  { labelEn: string; labelKanji: string; angleDeg: number; palaceKanji: string; palaceRomaji: string }
> = {
  SE: { labelEn: 'Southeast', labelKanji: '南東', angleDeg: 135, palaceKanji: '巽宮', palaceRomaji: 'Sonkyū' },
  S: { labelEn: 'South', labelKanji: '南', angleDeg: 180, palaceKanji: '離宮', palaceRomaji: 'Rikyū' },
  SW: { labelEn: 'Southwest', labelKanji: '南西', angleDeg: 225, palaceKanji: '坤宮', palaceRomaji: 'Konkyū' },
  E: { labelEn: 'East', labelKanji: '東', angleDeg: 90, palaceKanji: '震宮', palaceRomaji: 'Shinkyū' },
  CENTER: { labelEn: 'Center', labelKanji: '中宮', angleDeg: 0, palaceKanji: '中宮', palaceRomaji: 'Chūgū' },
  W: { labelEn: 'West', labelKanji: '西', angleDeg: 270, palaceKanji: '兌宮', palaceRomaji: 'Dakyū' },
  NE: { labelEn: 'Northeast', labelKanji: '北東', angleDeg: 45, palaceKanji: '艮宮', palaceRomaji: 'Gonkyū' },
  N: { labelEn: 'North', labelKanji: '北', angleDeg: 0, palaceKanji: '坎宮', palaceRomaji: 'Kankyū' },
  NW: { labelEn: 'Northwest', labelKanji: '北西', angleDeg: 315, palaceKanji: '乾宮', palaceRomaji: 'Kenkyū' },
};

const OPPOSITE_DIRECTION: Record<OuterDirection, OuterDirection> = {
  N: 'S',
  NE: 'SW',
  E: 'W',
  SE: 'NW',
  S: 'N',
  SW: 'NE',
  W: 'E',
  NW: 'SE',
};

/** Productive (Sōshō) pairs: producer -> produced */
const PRODUCES: Record<FiveElement, FiveElement> = {
  water: 'wood',
  wood: 'fire',
  fire: 'earth',
  earth: 'metal',
  metal: 'water',
};

export function getElementRelation(
  userElement: FiveElement,
  otherElement: FiveElement
): 'soshou_helps' | 'soshou_drains' | 'hiwa' | 'sokoku' {
  if (userElement === otherElement) return 'hiwa';
  if (PRODUCES[otherElement] === userElement) return 'soshou_helps';
  if (PRODUCES[userElement] === otherElement) return 'soshou_drains';
  return 'sokoku';
}

export function calculateHonmeisei(birthDate: string): NineStarNumber {
  const { effectiveYear } = resolveRisshunYear(birthDate);
  const r = ((effectiveYear % 9) + 9) % 9;
  return (((10 - r) % 9) + 1) as NineStarNumber;
}

export function build2027PalaceBoard(userStar: NineStarNumber): PalaceCell[] {
  const userMeta = NINE_STARS[userStar];

  return BOARD_2027_ORDER.map((dir) => {
    const meta = DIRECTION_META[dir];
    const starNum = DIRECTION_STAR_2027[dir];
    const starMeta = NINE_STARS[starNum];
    const isEhoSector = false; // 2027 Ehō (345° NNW) sits on the N/NW boundary (inside N under equal 45° sectors)

    if (dir === 'CENTER') {
      return {
        direction: dir,
        ...meta,
        star: starNum,
        starKanji: starMeta.kanji,
        starRomaji: starMeta.romaji,
        starEnglish: starMeta.english,
        element: starMeta.element,
        elementKanji: starMeta.elementKanji,
        status: 'center',
        relationToUser: userStar === 9 ? 'self' : 'center',
        tags: userStar === 9 ? ['八方塞がり', '中宮'] : ['2027 Center'],
        reason:
          userStar === 9
            ? 'Your star sits in the Center Palace in 2027, a 9-year pivot point (Happō-fusagari). Focus on grounding and reflection rather than bold expansion.'
            : 'Nine Purple Fire (九紫火星) rules the 2027 center, amplifying honesty, clarity, and visibility across all directions.',
        universalUnlucky: [],
        personalUnlucky: userStar === 9 ? ['八方塞がり (Center review year)'] : [],
        isEhoSector: false,
      };
    }

    const universalUnlucky: string[] = [];
    if (dir === 'N') universalUnlucky.push('五黄殺 (Goōsatsu)');
    if (dir === 'S') universalUnlucky.push('暗剣殺 (Ankensatsu)');
    if (dir === 'NE') universalUnlucky.push('歳破 (Saiha, opposite 丁未)');

    const personalUnlucky: string[] = [];
    if (userStar !== 9) {
      if (starNum === userStar) {
        personalUnlucky.push('本命殺 (Honmeisatsu)');
      } else if (OPPOSITE_DIRECTION[dir] === userMeta.palace2027) {
        personalUnlucky.push('本命的殺 (Honmei-tekisatsu)');
      }
    }

    const rel = getElementRelation(userMeta.element, starMeta.element);
    const hasUnlucky = universalUnlucky.length > 0 || personalUnlucky.length > 0;

    let status: PalaceCell['status'];
    const tags: string[] = [];
    let reason = '';

    if (hasUnlucky) {
      status = 'unlucky';
      if (dir === 'N') tags.push('五黄殺');
      if (dir === 'S') tags.push('暗剣殺');
      if (dir === 'NE') tags.push('歳破');
      if (personalUnlucky.some((t) => t.startsWith('本命殺'))) tags.push('本命殺');
      if (personalUnlucky.some((t) => t.startsWith('本命的殺'))) tags.push('本命的殺');

      const combined = [...universalUnlucky, ...personalUnlucky].join(' · ');
      reason = `Unfavorable for major relocation or long trips in 2027 due to ${combined}. Everyday short commutes are fine.`;
    } else if (rel === 'soshou_helps' || rel === 'soshou_drains' || rel === 'hiwa') {
      status = 'kippoi';
      const relLabel = rel === 'hiwa' ? '比和' : '相生';
      tags.push(`吉方位 · ${relLabel}`);

      if (rel === 'soshou_helps') {
        reason = `Personal Lucky Direction (Kippōi): ${starMeta.kanji} (${starMeta.element}) nourishes your ${userMeta.kanji} (${userMeta.element}) via the Sōshō (相生) cycle.`;
      } else if (rel === 'soshou_drains') {
        reason = `Personal Lucky Direction (Kippōi): Your ${userMeta.kanji} (${userMeta.element}) harmonizes creatively with ${starMeta.kanji} (${starMeta.element}) via Sōshō (相生).`;
      } else {
        reason = `Personal Lucky Direction (Kippōi): Same-element harmony (比和 Hiwa) between your ${userMeta.element} star and ${starMeta.kanji} strengthens stability.`;
      }
    } else {
      status = 'neutral';
      tags.push('平 · Neutral');
      reason = `No major affliction here, though ${starMeta.kanji} (${starMeta.element}) sits in tension (相剋 Sōkoku) with your ${userMeta.element} element. Move neutrally without forcing outcomes.`;
    }

    return {
      direction: dir,
      ...meta,
      star: starNum,
      starKanji: starMeta.kanji,
      starRomaji: starMeta.romaji,
      starEnglish: starMeta.english,
      element: starMeta.element,
      elementKanji: starMeta.elementKanji,
      status,
      relationToUser: rel,
      tags,
      reason,
      universalUnlucky,
      personalUnlucky,
      isEhoSector,
    };
  });
}

export function calculateNineStarProfile(birthDate: string): NineStarProfile {
  const risshun = resolveRisshunYear(birthDate);
  const starNum = calculateHonmeisei(birthDate);
  const meta = NINE_STARS[starNum];
  const palaceBoard = build2027PalaceBoard(starNum);

  return {
    ...meta,
    palaceBoard,
    kippoiDirections: palaceBoard.filter((c) => c.status === 'kippoi'),
    unluckyDirections: palaceBoard.filter((c) => c.status === 'unlucky'),
    isHappoFusagari: starNum === 9,
    risshun,
  };
}
