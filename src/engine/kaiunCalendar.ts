import type { LuckyDayCategory, LuckyDayEntry } from './types';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

/** Reference epoch: 2000-01-01 is 戊午 (stem 4, branch 6, sexagenary index 54). */
const KANSHI_REF_MS = Date.UTC(2000, 0, 1);

export interface DayKanshi {
  index: number; // 0..59
  stemIndex: number; // 0..9
  branchIndex: number; // 0..11
  kanji: string;
}

export function getDayKanshi(year: number, month: number, day: number): DayKanshi {
  const days = Math.round((Date.UTC(year, month - 1, day) - KANSHI_REF_MS) / 86400000);
  const index = ((54 + days) % 60 + 60) % 60;
  const stemIndex = index % 10;
  const branchIndex = index % 12;
  return { index, stemIndex, branchIndex, kanji: STEMS[stemIndex] + BRANCHES[branchIndex] };
}

/**
 * Exact 2027 JST solar-term (節入り) cutoffs defining setsu-months 1..12:
 * 1=丑月(Jan 5), 2=寅月(Feb 4), ..., 11=亥月(Nov 8 00:38 JST), 12=子月(Dec 7).
 */
const SETSUIRI_2027: Array<[number, number, number]> = [
  [1, 1, 12],
  [1, 5, 1],
  [2, 4, 2],
  [3, 6, 3],
  [4, 5, 4],
  [5, 6, 5],
  [6, 6, 6],
  [7, 7, 7],
  [8, 8, 8],
  [9, 8, 9],
  [10, 8, 10],
  [11, 8, 11],
  [12, 7, 12],
];

export function getSetsuMonth2027(month: number, day: number): number {
  let sm = 12;
  for (const [smM, smD, val] of SETSUIRI_2027) {
    if (month > smM || (month === smM && day >= smD)) sm = val;
  }
  return sm;
}

/**
 * Traditional Japanese Ichiryūmanbaibi (一粒万倍日) branches by setsu-month.
 * Verified against Japanese koyomi calendars (e.g., 丑月 Jan 2027: 子・卯 -> Jan 9, 12, 21, 24).
 */
const ICHIRYUMANBAIBI_BRANCHES: Record<number, readonly number[]> = {
  1: [0, 3], // 丑月: 子・卯
  2: [1, 6], // 寅月: 丑・午
  3: [2, 9], // 卯月: 寅・酉
  4: [0, 3], // 辰月: 子・卯
  5: [3, 4], // 巳月: 卯・辰
  6: [5, 6], // 午月: 巳・午
  7: [6, 9], // 未月: 午・酉
  8: [0, 7], // 申月: 子・未
  9: [3, 8], // 酉月: 卯・申
  10: [6, 9], // 戌月: 午・酉
  11: [9, 10], // 亥月: 酉・戌
  12: [0, 11], // 子月: 子・亥
};

/** Exact 2027 Tenshanichi (天赦日) dates (spring=戊寅, summer=甲午, autumn=戊申, winter=甲子). */
const TENSHANICHI_2027 = new Set<string>([
  '2027-02-28',
  '2027-04-29',
  '2027-05-15',
  '2027-07-14',
  '2027-09-26',
  '2027-12-11',
]);

/** Standout curated Taian overlaps & Japanese holidays in 2027. */
const SPECIAL_NOTES_2027: Record<
  string,
  { extraBadges?: string[]; title?: string; bestFor?: string; caveat?: string; isTopPick?: boolean; isHoliday?: string }
> = {
  '2027-01-02': {
    extraBadges: ['大安'],
    title: 'New Year Taian & Snake Day',
    bestFor: 'First wallet use, shrine prayers & creative arts',
  },
  '2027-01-11': {
    isHoliday: 'Coming of Age Day',
    bestFor: 'Holiday Tiger Day: smart purchases, short trips & safe returns',
  },
  '2027-02-04': {
    extraBadges: ['立春'],
    title: 'Risshun (Start of Spring) & Tiger Day',
    bestFor: '2027 Nine Star Ki officially turns to 九紫火星 center at 10:46 JST!',
  },
  '2027-02-28': {
    title: 'Tenshanichi + Tiger Day',
    bestFor: 'First Heaven-Forgives-All day of 2027! Bold resets, travel & big starts',
  },
  '2027-03-07': {
    extraBadges: ['大安'],
    title: 'Taian + Ichiryūmanbaibi',
    bestFor: 'Celebrations, proposals & milestone announcements',
  },
  '2027-04-15': {
    extraBadges: ['大安'],
    title: 'Taian + Ichiryūmanbaibi',
    bestFor: 'Important meetings, joyful gatherings & fresh launches',
  },
  '2027-04-27': {
    extraBadges: ['大安'],
    title: 'Taian + Ichiryūmanbaibi',
    bestFor: 'Golden Week preparations & celebrations',
  },
  '2027-04-29': {
    isHoliday: 'Shōwa Day',
    title: 'Tenshanichi + Tiger Day',
    bestFor: 'Holiday Heaven-Forgives-All day! Travel, vows & fresh chapters',
  },
  '2027-05-15': {
    title: 'Tenshanichi (Heaven Forgives All)',
    bestFor: 'Saturday supreme auspicious day: clear old regrets & begin fresh',
  },
  '2027-06-19': {
    title: 'Super Wealth Saturday (己巳 + 一粒万倍日)',
    bestFor: 'Rare 60-day Tsuchinoto-mi + Ichiryūmanbaibi overlap for finance & craft',
  },
  '2027-07-14': {
    title: 'Super Lucky Day #1 of 2027',
    bestFor: 'Tenshanichi meets Ichiryūmanbaibi! Powerhouse day for launches & commitments',
    caveat: 'Falls on Butsumetsu (仏滅) in the six-day rokuyō cycle. Traditionalists favor Dec 11 if avoiding rokuyō clouds.',
  },
  '2027-08-18': {
    extraBadges: ['大安'],
    title: 'Taian + Tsuchinoto-mi (Wealth Day)',
    bestFor: 'Smooth Benzaiten financial, musical & artistic blessings',
  },
  '2027-09-23': {
    isHoliday: 'Autumnal Equinox Day',
    extraBadges: ['秋分'],
    title: 'Autumn Equinox Snake Day',
    bestFor: 'Seasonal balance, gratitude & creative craft',
  },
  '2027-09-26': {
    extraBadges: ['神吉日'],
    title: 'Super Lucky Day #2 of 2027',
    bestFor: 'Sunday Tenshanichi (戊申) + Ichiryūmanbaibi + Kamikichi shrine blessing day',
    caveat: 'Overlaps with Fujōjubi (不成就日, day of unfulfilled wishes) and Senpu (先負). Great for shrine gratitude & afternoon starts.',
  },
  '2027-10-30': {
    extraBadges: ['大安'],
    title: 'Taian + Ichiryūmanbaibi',
    bestFor: 'Celebrations, proposals & joyful autumn purchases',
  },
  '2027-12-10': {
    extraBadges: ['大安'],
    title: 'Taian + Ichiryūmanbaibi',
    bestFor: 'Warm lead-in to Dec 11; note Fujōjubi overlap so save big signatures for tomorrow',
  },
  '2027-12-11': {
    extraBadges: ['甲子の日', '天恩日'],
    title: '#1 Ultimate Lucky Day of 2027',
    bestFor: 'Saturday Tenshanichi + Ichiryūmanbaibi + Kōshi-no-hi (start of a 60-day cycle) + Ten’on-nichi!',
    caveat: 'Rokuyō is Shakkō (赤口): traditionally peak auspicious hours are around noon (11:00–13:00 JST).',
    isTopPick: true,
  },
  '2027-12-22': {
    extraBadges: ['冬至', '大安'],
    title: 'Winter Solstice Taian + Grain Day',
    bestFor: 'Warm yuzu bath, quiet reflection & welcoming returning sunlight',
  },
};

function build2027KaiunCalendar(): LuckyDayEntry[] {
  const entries: LuckyDayEntry[] = [];

  for (let month = 1; month <= 12; month++) {
    const maxDay = new Date(Date.UTC(2027, month, 0)).getUTCDate();
    for (let day = 1; day <= maxDay; day++) {
      const dateStr = `2027-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const kanshi = getDayKanshi(2027, month, day);
      const setsuMonth = getSetsuMonth2027(month, day);

      const isTensha = TENSHANICHI_2027.has(dateStr);
      const isManbai = ICHIRYUMANBAIBI_BRANCHES[setsuMonth].includes(kanshi.branchIndex);
      const isTsuchinotoMi = kanshi.index === 5; // 己巳
      const isTora = kanshi.branchIndex === 2; // 寅
      const isMi = kanshi.branchIndex === 5; // 巳
      const isSuper = isTensha && isManbai;
      const special = SPECIAL_NOTES_2027[dateStr];

      // Include every Super, Tenshanichi, Tsuchinoto-mi, Ichiryūmanbaibi, key Tiger Days, or curated special day
      const includeDay =
        isSuper ||
        isTensha ||
        isTsuchinotoMi ||
        isManbai ||
        (isTora && (month === 1 || month === 2 || month === 7 || month === 10 || month === 11)) ||
        Boolean(special);

      if (!includeDay) continue;

      const categories: LuckyDayCategory[] = [];
      const badges: string[] = [];

      if (isSuper) {
        categories.push('super');
        badges.push('最強開運日');
      }
      if (isTensha) {
        categories.push('tenshanichi');
        badges.push('天赦日');
      }
      if (isTsuchinotoMi) {
        categories.push('tsuchinotomi');
        badges.push('己巳の日');
      }
      if (isManbai) {
        categories.push('ichiryumanbaibi');
        badges.push('一粒万倍日');
      }
      if (isTora) {
        categories.push('toranohi');
        badges.push('寅の日');
      }
      if (isMi && !isTsuchinotoMi) {
        categories.push('minohi');
        badges.push('巳の日');
      } else if (isTsuchinotoMi) {
        categories.push('minohi');
      }

      if (special?.extraBadges) {
        for (const b of special.extraBadges) {
          if (!badges.includes(b)) badges.push(b);
        }
      }

      const weekday = WEEKDAYS[new Date(Date.UTC(2027, month - 1, day)).getUTCDay()];
      let title = special?.title;
      let bestFor = special?.bestFor;

      if (!title) {
        if (isTsuchinotoMi) {
          title = `Tsuchinoto-mi Wealth Day (${kanshi.kanji})`;
          bestFor = 'Once-every-60-days Benzaiten blessing for finances, wallets & arts';
        } else if (isManbai && isTora) {
          title = `Grain + Tiger Double Day (${kanshi.kanji})`;
          bestFor = 'Travel bookings, smart purchases & projects meant to return multiplied';
        } else if (isManbai && isMi) {
          title = `Grain + Snake Day (${kanshi.kanji})`;
          bestFor = 'Creative craft, savings & small business beginnings';
        } else if (isManbai) {
          title = `Ichiryūmanbaibi (${kanshi.kanji})`;
          bestFor = 'Planting positive seeds: study, savings, launches & new habits';
        } else if (isTora) {
          title = `Day of the Tiger (${kanshi.kanji})`;
          bestFor = 'Safe round-trip travel & thoughtful investments that return';
        } else {
          title = `Day of the Snake (${kanshi.kanji})`;
          bestFor = 'Quiet wealth rituals, craftsmanship & shrine visits';
        }
      }

      entries.push({
        date: dateStr,
        month,
        day,
        weekday,
        categories,
        badges,
        title,
        bestFor: bestFor ?? 'Auspicious day for thoughtful new beginnings',
        caveat: special?.caveat,
        isTopPick: special?.isTopPick,
        isHoliday: special?.isHoliday,
      });
    }
  }

  return entries;
}

/**
 * Algorithmically derived & verified 2027 (Reiwa 9) Japanese Kaiunbi (開運日) Almanac.
 * Daily kanshi computed directly from epoch 2000-01-01 = 戊午 (zero manual transcription errors).
 */
export const KAIUN_CALENDAR_2027: LuckyDayEntry[] = build2027KaiunCalendar();

export const SUPER_LUCKY_DAYS_2027 = KAIUN_CALENDAR_2027.filter((d) =>
  d.categories.includes('super')
);

export const CATEGORY_LEGEND: Array<{
  key: LuckyDayCategory | 'all';
  label: string;
  kanji: string;
  description: string;
}> = [
  { key: 'all', label: 'All Days', kanji: '全て', description: 'Every curated lucky day across Reiwa 9 (2027).' },
  { key: 'super', label: 'Super Lucky', kanji: '最強開運日', description: 'Rare overlaps of Tenshanichi + Ichiryūmanbaibi.' },
  { key: 'tenshanichi', label: 'Tenshanichi', kanji: '天赦日', description: 'Only 6 per year. Heaven forgives all missteps.' },
  { key: 'tsuchinotomi', label: 'Wealth (己巳)', kanji: '己巳の日', description: 'Every 60 days. Strongest Benzaiten financial blessing.' },
  { key: 'ichiryumanbaibi', label: 'Grain Multiplied', kanji: '一粒万倍日', description: 'One grain becomes ten thousand. Avoid borrowing money.' },
  { key: 'toranohi', label: 'Tiger Day', kanji: '寅の日', description: 'Safe returns on travel & thoughtful investments.' },
];
