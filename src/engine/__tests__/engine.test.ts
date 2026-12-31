import { describe, expect, it } from 'vitest';
import {
  build2027PalaceBoard,
  buildSlipFromSeed,
  calculateCompatibility2027,
  calculateEto,
  calculateHonmeisei,
  calculateNineStarProfile,
  calculateSaikyoRank2027,
  calculateYakudoshi2027,
  computeFull2027Profile,
  computeOmikujiWeights,
  daysInMonth,
  decodeSharePayload,
  drawOmikuji,
  encodeSharePayload,
  formatClampedIsoDate,
  getDayKanshi,
  getRisshunDay,
  getWesternZodiac,
  KAIUN_CALENDAR_2027,
  parseSafeYmd,
  readSharePayloadFromHash,
  resolveRisshunYear,
  SUPER_LUCKY_DAYS_2027,
  TIER_ORDER,
  ZODIAC_LIST,
} from '../index';
import { sanitizeStoredDraws } from '../../utils/storage';

describe('risshun.ts', () => {
  it('uses Feb 4 standard cutoff and assigns previous year before Risshun', () => {
    const before = resolveRisshunYear('2000-02-03');
    expect(before.isBeforeRisshun).toBe(true);
    expect(before.effectiveYear).toBe(1999);
    expect(before.showRisshunNotice).toBe(true);

    const onDay = resolveRisshunYear('2000-02-04');
    expect(onDay.isBeforeRisshun).toBe(false);
    expect(onDay.effectiveYear).toBe(2000);
  });

  it('handles Feb 3 and Feb 5 astronomical Risshun exception years accurately', () => {
    expect(getRisshunDay(2021)).toBe(3);
    expect(getRisshunDay(2025)).toBe(3);
    expect(resolveRisshunYear('2021-02-02').effectiveYear).toBe(2020);
    expect(resolveRisshunYear('2021-02-03').effectiveYear).toBe(2021);
    expect(resolveRisshunYear('2025-02-03').effectiveYear).toBe(2025);

    // Feb 5 Risshun years (1902–1984)
    expect(getRisshunDay(1984)).toBe(5);
    expect(getRisshunDay(1972)).toBe(5);
    expect(resolveRisshunYear('1984-02-04').effectiveYear).toBe(1983);
    expect(resolveRisshunYear('1984-02-04').isBeforeRisshun).toBe(true);
    expect(calculateHonmeisei('1984-02-04')).toBe(8); // 八白土星 (1983)
    expect(calculateHonmeisei('1984-02-05')).toBe(7); // 七赤金星 (1984)
  });

  it('flags invalid and whitespace-padded dates strictly', () => {
    expect(() => resolveRisshunYear('1999-02-30')).toThrow();
    expect(() => resolveRisshunYear('1800-01-01')).toThrow();
    expect(() => resolveRisshunYear(' 1999-05-14 ')).toThrow();
    expect(() => resolveRisshunYear('not-a-date')).toThrow();
  });

  it('computes month lengths and clamps leap-year and range edges safely', () => {
    expect(daysInMonth(2000, 2)).toBe(29);
    expect(daysInMonth(1999, 2)).toBe(28);
    expect(daysInMonth(2027, 4)).toBe(30);
    expect(formatClampedIsoDate(1999, 2, 29)).toBe('1999-02-28');
    expect(formatClampedIsoDate(2000, 4, 31)).toBe('2000-04-30');
    expect(formatClampedIsoDate(1850, 1, 15)).toBe('1900-01-15');
    expect(formatClampedIsoDate(2099, 12, 31)).toBe('2027-12-31');
    expect(parseSafeYmd('invalid')).toEqual({ year: 1999, month: 5, day: 14 });
  });
});

describe('kyusei.ts', () => {
  it('calculates Honmeisei accurately across Risshun boundaries', () => {
    expect(calculateHonmeisei('2027-06-15')).toBe(9);
    expect(calculateHonmeisei('2026-06-15')).toBe(1);
    expect(calculateHonmeisei('2025-06-15')).toBe(2);
    expect(calculateHonmeisei('2024-06-15')).toBe(3);
    expect(calculateHonmeisei('2000-02-03')).toBe(1);
    expect(calculateHonmeisei('2000-02-04')).toBe(9);
    expect(calculateHonmeisei('1995-08-15')).toBe(5);
    expect(calculateHonmeisei('1990-05-01')).toBe(1);
    expect(calculateHonmeisei('2021-02-03')).toBe(6);
  });

  it('builds the 2027 Nine-Palace board with universal N/S/NE afflictions', () => {
    const board = build2027PalaceBoard(1);
    const north = board.find((c) => c.direction === 'N')!;
    const south = board.find((c) => c.direction === 'S')!;
    const ne = board.find((c) => c.direction === 'NE')!;
    const center = board.find((c) => c.direction === 'CENTER')!;

    expect(center.star).toBe(9);
    expect(north.star).toBe(5);
    expect(north.tags).toContain('五黄殺');
    expect(south.star).toBe(4);
    expect(south.tags).toContain('暗剣殺');
    expect(ne.star).toBe(3);
    expect(ne.tags).toContain('歳破');
  });

  it('computes accurate first-principles Kippōi directions for each star', () => {
    const kippoiOf = (s: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9) =>
      build2027PalaceBoard(s)
        .filter((c) => c.status === 'kippoi')
        .map((c) => c.direction)
        .sort();

    expect(kippoiOf(1)).toEqual(['E', 'SW']);
    expect(kippoiOf(3)).toEqual(['NW']);
    expect(kippoiOf(4)).toEqual(['NW']);
    expect(kippoiOf(7)).toEqual(['NW', 'SE', 'SW']);
    expect(kippoiOf(9)).toEqual(['SE', 'W']);

    const nineProfile = calculateNineStarProfile('2000-08-10');
    expect(nineProfile.isHappoFusagari).toBe(true);
    expect(nineProfile.rank2027).toBe(5);
  });
});

describe('eto.ts', () => {
  it('computes 60-year Sexagenary Eto accurately', () => {
    expect(calculateEto('2027-01-01').fullKanji).toBe('丁未');
    expect(calculateEto('1995-08-15').fullKanji).toBe('乙亥');
    expect(calculateEto('2000-05-01').fullKanji).toBe('庚辰');
  });

  it('classifies 2027 丁未 affinities accurately', () => {
    expect(calculateEto('1999-05-14').affinity2027.kind).toBe('sango');
    expect(calculateEto('1995-05-14').affinity2027.kind).toBe('sango');
    expect(calculateEto('2002-05-14').affinity2027.kind).toBe('shigo');
    expect(calculateEto('2003-05-14').affinity2027.kind).toBe('toshi');
    expect(calculateEto('1997-05-14').affinity2027.kind).toBe('chu');
    expect(calculateEto('1996-05-14').affinity2027.kind).toBe('gai');
    expect(calculateEto('1994-05-14').affinity2027.kind).toBe('ha');
  });
});

describe('yakudoshi.ts', () => {
  it('identifies men and women 2027 calamity years and Risshun cohort notes correctly', () => {
    expect(calculateYakudoshi2027('2003-06-01', 'male').stage).toBe('hon');
    expect(calculateYakudoshi2027('1986-06-01', 'male').stage).toBe('taiyaku');
    expect(calculateYakudoshi2027('1967-06-01', 'male').isKanreki).toBe(true);
    expect(calculateYakudoshi2027('1987-06-01', 'male').stage).toBe('mae');
    expect(calculateYakudoshi2027('1985-06-01', 'male').stage).toBe('ato');

    expect(calculateYakudoshi2027('2009-06-01', 'female').stage).toBe('hon');
    expect(calculateYakudoshi2027('1995-06-01', 'female').stage).toBe('taiyaku');
    expect(calculateYakudoshi2027('1991-06-01', 'female').stage).toBe('hon');
    expect(calculateYakudoshi2027('1967-06-01', 'female').isKanreki).toBe(true);

    expect(calculateYakudoshi2027('1995-06-01', 'unspecified').stage).toBe('skipped');
    // Pre-Risshun Feb 4 in 1984 should carry earlyBirthNote with kazoe-doshi 45
    const y1984 = calculateYakudoshi2027('1984-02-04', 'male');
    expect(y1984.earlyBirthNote).toContain('Feb 5, 1984');
    expect(y1984.earlyBirthNote).toContain('45');
    // Born on Feb 3 in 2021 (Risshun day) should NOT have earlyBirthNote
    expect(calculateYakudoshi2027('2021-02-03', 'male').earlyBirthNote).toBeNull();
  });
});

describe('saikyoRank.ts', () => {
  it('assigns unique deterministic ranks 1..576 with valid percentiles (never > 100%)', () => {
    const ranks = new Set<number>();
    const sampleDateForZodiac: Record<string, string> = {
      aries: '04-05',
      taurus: '05-05',
      gemini: '06-05',
      cancer: '07-05',
      leo: '08-05',
      virgo: '09-05',
      libra: '10-05',
      scorpio: '11-05',
      sagittarius: '12-05',
      capricorn: '01-05',
      aquarius: '02-05',
      pisces: '03-05',
    };

    for (const z of ZODIAC_LIST) {
      expect(getWesternZodiac(`2000-${sampleDateForZodiac[z.key]}`).key).toBe(z.key);
      for (let yearOffset = 0; yearOffset < 12; yearOffset++) {
        const yr = 1984 + yearOffset;
        for (const bt of ['A', 'B', 'O', 'AB'] as const) {
          const res = calculateSaikyoRank2027(`${yr}-${sampleDateForZodiac[z.key]}`, bt)!;
          expect(res.rank).toBeGreaterThanOrEqual(1);
          expect(res.rank).toBeLessThanOrEqual(576);
          const pctMatch = /^Top (\d+)%$/.exec(res.percentileLabel);
          expect(pctMatch).not.toBeNull();
          const pct = Number(pctMatch![1]);
          expect(pct).toBeGreaterThanOrEqual(1);
          expect(pct).toBeLessThanOrEqual(100);
          ranks.add(res.rank);
        }
      }
    }

    expect(ranks.size).toBe(576);
    expect(calculateSaikyoRank2027('1999-05-14', 'unspecified')).toBeNull();
  });
});

describe('omikuji.ts', () => {
  it('computes positive weights nudged subtly by 2027 luck', () => {
    const luckyWeights = computeOmikujiWeights(1, 5);
    const quietWeights = computeOmikujiWeights(9, 2);

    for (const t of TIER_ORDER) {
      expect(luckyWeights[t]).toBeGreaterThanOrEqual(1);
      expect(quietWeights[t]).toBeGreaterThanOrEqual(1);
    }
    expect(luckyWeights.daikichi).toBeGreaterThan(quietWeights.daikichi);
    expect(quietWeights.kyo).toBeGreaterThan(luckyWeights.kyo);
  });

  it('draws deterministically with injected rng and reconstructs identically from seed', () => {
    const profile = computeFull2027Profile({
      birthDate: '1999-05-14',
      gender: 'female',
      bloodType: 'O',
    });

    const slipA = drawOmikuji(profile, true, () => 0.05);
    const slipB = buildSlipFromSeed(
      profile,
      slipA.tier,
      slipA.stickNumber,
      slipA.variantSeed,
      true
    );

    expect(slipA.tier).toBe('daikichi');
    expect(slipB).toEqual(slipA);
    expect(slipA.clauses).toHaveLength(8);
  });
});

describe('kaiunCalendar.ts & kanshi invariants', () => {
  it('matches verified 2027 kanshi epoch and lucky-day tags across every entry', () => {
    expect(getDayKanshi(2000, 1, 1).kanji).toBe('戊午');
    expect(getDayKanshi(2027, 9, 26).kanji).toBe('戊申');
    expect(getDayKanshi(2027, 12, 11).kanji).toBe('甲子');

    expect(SUPER_LUCKY_DAYS_2027.map((d) => d.date)).toEqual([
      '2027-07-14',
      '2027-09-26',
      '2027-12-11',
    ]);

    // Super Lucky Day #2 (2027-09-26) is 戊申 (Monkey), NOT Snake Day (巳の日)
    const sep26 = SUPER_LUCKY_DAYS_2027.find((d) => d.date === '2027-09-26')!;
    expect(sep26.categories).not.toContain('minohi');
    expect(sep26.badges).not.toContain('巳の日');

    // Every single calendar entry's Tora/Mi/Tsuchinoto-mi tag must match its true kanshi
    for (const entry of KAIUN_CALENDAR_2027) {
      const k = getDayKanshi(2027, entry.month, entry.day);
      expect(entry.categories.includes('toranohi')).toBe(k.branchIndex === 2);
      expect(entry.categories.includes('minohi')).toBe(k.branchIndex === 5);
      expect(entry.categories.includes('tsuchinotomi')).toBe(k.index === 5);
    }

    const tenshanichi = KAIUN_CALENDAR_2027.filter((d) =>
      d.categories.includes('tenshanichi')
    );
    expect(tenshanichi).toHaveLength(6);
    expect(KAIUN_CALENDAR_2027.filter((d) => d.categories.includes('tsuchinotomi'))).toHaveLength(6);
    expect(SUPER_LUCKY_DAYS_2027.find((d) => d.date === '2027-12-11')?.isTopPick).toBe(true);
  });
});

describe('compatibility.ts, shareCodec.ts & storage.ts', () => {
  it('calculates Eto + Five-Element compatibility accurately', () => {
    const great = calculateCompatibility2027('1995-05-10', '1999-05-10');
    expect(great.etoRelation.kanji).toBe('三合');
    expect(great.score).toBeGreaterThanOrEqual(75);

    const opposed = calculateCompatibility2027('1997-05-10', '2003-05-10');
    expect(opposed.etoRelation.kanji).toBe('冲');
  });

  it('encodes/decodes share URLs cleanly and strictly rejects tampered payloads', () => {
    const payload = {
      b: '1999-05-14',
      g: 'female' as const,
      t: 'O' as const,
      r: 'daikichi' as const,
      s: 42,
      v: 1337,
      o: true,
    };
    const token = encodeSharePayload(payload);
    expect(decodeSharePayload(token)).toEqual(payload);
    expect(readSharePayloadFromHash(`#kuji=${token}`)).toEqual(payload);
    expect(decodeSharePayload('not-valid-base64!!!')).toBeNull();
    expect(readSharePayloadFromHash('#kuji=bad')).toBeNull();

    // Non-boolean `o` ("false") must be rejected instead of coerced to true
    const forgedToken = btoa(
      JSON.stringify({ ...payload, o: 'false' })
    ).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
    expect(decodeSharePayload(forgedToken)).toBeNull();
  });

  it('filters out corrupted localStorage entries cleanly', () => {
    expect(sanitizeStoredDraws('bad')).toEqual([]);
    expect(sanitizeStoredDraws([{}, null, { id: 'x' }])).toEqual([]);
  });
});
