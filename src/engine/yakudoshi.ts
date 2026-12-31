import { parseBirthDateStrict, resolveRisshunYear } from './risshun';
import type { GenderOption, YakudoshiResult, YakudoshiStage } from './types';

interface YakudoshiEntry {
  stage: Exclude<YakudoshiStage, 'none' | 'skipped'>;
  stageKanji: string;
  stageRomaji: string;
  title: string;
  summary: string;
}

const MEN_TABLE: Record<number, YakudoshiEntry> = {
  24: {
    stage: 'mae',
    stageKanji: '前厄',
    stageRomaji: 'Mae-yaku',
    title: 'Pre-Calamity Transition (24)',
    summary:
      'Entering the early threshold of men’s 25 Yakudoshi. Energy pivots rapidly toward adult independence.',
  },
  25: {
    stage: 'hon',
    stageKanji: '本厄',
    stageRomaji: 'Hon-yaku',
    title: 'Main Calamity Year (25)',
    summary:
      'Men’s first major Yakudoshi, traditionally a year to guard health, avoid reckless leaps, and visit a shrine for Yakuyoke (厄除け).',
  },
  26: {
    stage: 'ato',
    stageKanji: '後厄',
    stageRomaji: 'Ato-yaku',
    title: 'Post-Calamity Wind-Down (26)',
    summary:
      'The closing year of the 25 cycle. Pace yourself as lingering fatigue gradually lifts toward smoother ground.',
  },
  41: {
    stage: 'mae',
    stageKanji: '前厄',
    stageRomaji: 'Mae-yaku',
    title: 'Pre-Great Calamity Year (41)',
    summary:
      'Stepping up to men’s 42 Taiyaku. Prioritize health checkups and simplify mounting responsibilities.',
  },
  42: {
    stage: 'taiyaku',
    stageKanji: '大厄',
    stageRomaji: 'Taiyaku (Great Yakudoshi)',
    title: 'Great Calamity Year (42)',
    summary:
      'Known historically as "shi-ni" (42), men’s most significant Yakudoshi. Many Japanese shrines perform a gentle blessing (ご祈祷) to turn transition into protection.',
  },
  43: {
    stage: 'ato',
    stageKanji: '後厄',
    stageRomaji: 'Ato-yaku',
    title: 'Post-Great Calamity Year (43)',
    summary:
      'The final year of the 42 triad. Steady routines and gratitude help you close this chapter gracefully.',
  },
  60: {
    stage: 'mae',
    stageKanji: '前厄',
    stageRomaji: 'Mae-yaku',
    title: 'Pre-Kanreki Yakudoshi (60)',
    summary:
      'Approaching your 61st kazoe-doshi rebirth (還暦 Kanreki). Rebalance work and vitality.',
  },
  61: {
    stage: 'hon',
    stageKanji: '本厄・還暦',
    stageRomaji: 'Hon-yaku & Kanreki',
    title: 'Main Yakudoshi & Kanreki (61)',
    summary:
      'Both a traditional Yakudoshi and the joyful 60-year zodiac rebirth (還暦), honoring a full sexagenary cycle with renewed care.',
  },
  62: {
    stage: 'ato',
    stageKanji: '後厄',
    stageRomaji: 'Ato-yaku',
    title: 'Post-Kanreki Wind-Down (62)',
    summary:
      'Settling gently into your new 60-year cycle with steady wellness habits.',
  },
};

const WOMEN_TABLE: Record<number, YakudoshiEntry> = {
  18: {
    stage: 'mae',
    stageKanji: '前厄',
    stageRomaji: 'Mae-yaku',
    title: 'Pre-Calamity Transition (18)',
    summary:
      'Entering the threshold of women’s 19 Yakudoshi, a vivid coming-of-age turning point.',
  },
  19: {
    stage: 'hon',
    stageKanji: '本厄',
    stageRomaji: 'Hon-yaku',
    title: 'Main Calamity Year (19)',
    summary:
      'Women’s first traditional Yakudoshi, associated with new environments, studies, and caring for physical rhythm.',
  },
  20: {
    stage: 'ato',
    stageKanji: '後厄',
    stageRomaji: 'Ato-yaku',
    title: 'Post-Calamity Wind-Down (20)',
    summary:
      'Wrapping up the 19 cycle while stepping confidently into new freedoms.',
  },
  32: {
    stage: 'mae',
    stageKanji: '前厄',
    stageRomaji: 'Mae-yaku',
    title: 'Pre-Great Calamity Year (32)',
    summary:
      'Approaching women’s 33 Taiyaku. Rest well, listen to your body, and build gentle buffers into life.',
  },
  33: {
    stage: 'taiyaku',
    stageKanji: '大厄',
    stageRomaji: 'Taiyaku (Great Yakudoshi)',
    title: 'Great Calamity Year (33)',
    summary:
      'Called "san-zan" (33), women’s most prominent Yakudoshi, traditionally honored with shrine blessings and long-sleeved or colorful protective keepsakes (厄除け).',
  },
  34: {
    stage: 'ato',
    stageKanji: '後厄',
    stageRomaji: 'Ato-yaku',
    title: 'Post-Great Calamity Year (34)',
    summary:
      'Easing out of the 33 cycle. Keep nourishing habits strong as fresh momentum returns.',
  },
  36: {
    stage: 'mae',
    stageKanji: '前厄',
    stageRomaji: 'Mae-yaku',
    title: 'Pre-Calamity Year (36)',
    summary:
      'The gentle prelude to women’s 37 Yakudoshi, ideal for preventive care and decluttering commitments.',
  },
  37: {
    stage: 'hon',
    stageKanji: '本厄',
    stageRomaji: 'Hon-yaku',
    title: 'Main Calamity Year (37)',
    summary:
      'Women’s mid-life Yakudoshi, a wise year to pause, check health, and seek balance between giving and resting.',
  },
  38: {
    stage: 'ato',
    stageKanji: '後厄',
    stageRomaji: 'Ato-yaku',
    title: 'Post-Calamity Wind-Down (38)',
    summary:
      'Completing the 37 triad with clearer priorities and steady composure.',
  },
  60: {
    stage: 'mae',
    stageKanji: '前厄',
    stageRomaji: 'Mae-yaku',
    title: 'Pre-Kanreki Yakudoshi (60)',
    summary:
      'Approaching your 61st kazoe-doshi rebirth (還暦 Kanreki). Rebalance work and vitality.',
  },
  61: {
    stage: 'hon',
    stageKanji: '本厄・還暦',
    stageRomaji: 'Hon-yaku & Kanreki',
    title: 'Main Yakudoshi & Kanreki (61)',
    summary:
      'Both a traditional Yakudoshi and the joyful 60-year zodiac rebirth (還暦), marking a fresh start with wisdom and care.',
  },
  62: {
    stage: 'ato',
    stageKanji: '後厄',
    stageRomaji: 'Ato-yaku',
    title: 'Post-Kanreki Wind-Down (62)',
    summary:
      'Easing warmly into your renewed 60-year cycle.',
  },
};

const GENERAL_YAKUYOKE_TIPS = [
  'Keep something long (a scarf or necklace) or seven-colored (七色) nearby as a traditional charm for longevity.',
  'Offer a quiet prayer or acquire a Yakuyoke omamori (厄除けお守り) at a local shrine between New Year’s Day and Setsubun (Feb 3).',
  'Treat Yakudoshi as a compassionate reminder for annual health checkups rather than bad fate. Many people find it becomes a year of growth.',
];

export function calculateYakudoshi2027(
  birthDate: string,
  gender: GenderOption
): YakudoshiResult {
  const { year } = parseBirthDateStrict(birthDate);
  const risshun = resolveRisshunYear(birthDate);
  const kazoeDoshi = 2027 - year + 1;
  const earlyBirthNote = risshun.isBeforeRisshun
    ? `Note: Because you were born before Risshun (Feb ${risshun.risshunDay}, ${risshun.calendarYear}), some Japanese shrines count you in the preceding birth-year cohort (kazoe-doshi ${kazoeDoshi + 1}).`
    : null;

  if (gender === 'unspecified') {
    return {
      kazoeDoshi,
      gender,
      stage: 'skipped',
      stageKanji: '未選択',
      stageRomaji: 'Optional',
      title: 'Select Gender for Exact Yakudoshi',
      isKanreki: kazoeDoshi === 61,
      summary: `Your 2027 kazoe-doshi (数え年) is ${kazoeDoshi}. Traditional Japanese Yakudoshi differs between men (25, 42, 61) and women (19, 33, 37, 61).`,
      yakuyokeTips: [],
      earlyBirthNote,
    };
  }

  const table = gender === 'male' ? MEN_TABLE : WOMEN_TABLE;
  const entry = table[kazoeDoshi];
  const isKanreki = kazoeDoshi === 61;

  if (!entry) {
    return {
      kazoeDoshi,
      gender,
      stage: 'none',
      stageKanji: '平穏',
      stageRomaji: 'Clear Year',
      title: 'Not a Yakudoshi Year in 2027',
      isKanreki,
      summary: `At kazoe-doshi ${kazoeDoshi}, you are outside the traditional ${
        gender === 'male' ? 'men’s (25, 42, 61)' : 'women’s (19, 33, 37, 61)'
      } Yakudoshi cycles for 2027.`,
      yakuyokeTips: [
        'Still visit your shrine during Hatsumōde to give thanks for a clear, steady path in Reiwa 9.',
      ],
      earlyBirthNote,
    };
  }

  return {
    kazoeDoshi,
    gender,
    stage: entry.stage,
    stageKanji: entry.stageKanji,
    stageRomaji: entry.stageRomaji,
    title: entry.title,
    isKanreki,
    summary: entry.summary,
    yakuyokeTips: GENERAL_YAKUYOKE_TIPS,
    earlyBirthNote,
  };
}
