import type {
  FortuneTier,
  Full2027Profile,
  OmikujiClause,
  OmikujiSlip,
  OmikujiTierMeta,
} from './types';

export const TIER_ORDER: FortuneTier[] = [
  'daikichi',
  'chukichi',
  'shokichi',
  'kichi',
  'suekichi',
  'kyo',
  'daikyo',
];

export const TIER_META: Record<FortuneTier, OmikujiTierMeta> = {
  daikichi: {
    tier: 'daikichi',
    kanji: '大吉',
    romaji: 'Daikichi',
    english: 'Great Blessing',
    baseWeight: 16,
    accentHex: '#B83422',
    badgeBgHex: '#F5DFDA',
    isUnlucky: false,
    etiquetteNote: 'Keep this slip folded neatly in your wallet or notebook as a bright talisman for 2027.',
  },
  chukichi: {
    tier: 'chukichi',
    kanji: '中吉',
    romaji: 'Chūkichi',
    english: 'Middle Blessing',
    baseWeight: 20,
    accentHex: '#805C14',
    badgeBgHex: '#F3E8CF',
    isUnlucky: false,
    etiquetteNote: 'Carry it with gratitude. Middle blessings often grow into lasting wins through steady care.',
  },
  shokichi: {
    tier: 'shokichi',
    kanji: '小吉',
    romaji: 'Shōkichi',
    english: 'Small Blessing',
    baseWeight: 20,
    accentHex: '#2D5A3D',
    badgeBgHex: '#E0ECE4',
    isUnlucky: false,
    etiquetteNote: 'Treasure quiet joys. A calm heart multiplies every small blessing through the seasons.',
  },
  kichi: {
    tier: 'kichi',
    kanji: '吉',
    romaji: 'Kichi',
    english: 'Blessing',
    baseWeight: 20,
    accentHex: '#2B5B84',
    badgeBgHex: '#E2E9F0',
    isUnlucky: false,
    etiquetteNote: 'Balanced and auspicious. Tuck it away or tie it on the rack to seal your wish.',
  },
  suekichi: {
    tier: 'suekichi',
    kanji: '末吉',
    romaji: 'Suekichi',
    english: 'Future Blessing',
    baseWeight: 14,
    accentHex: '#5A6673',
    badgeBgHex: '#E8EAEC',
    isUnlucky: false,
    etiquetteNote: 'Patience is your lantern. Good fortune ripens toward the later half of 2027.',
  },
  kyo: {
    tier: 'kyo',
    kanji: '凶',
    romaji: 'Kyō',
    english: 'Caution',
    baseWeight: 8,
    accentHex: '#47403B',
    badgeBgHex: '#E6E1DA',
    isUnlucky: true,
    etiquetteNote: 'Shrine tradition invites you to tie this slip to the Musubidokoro rack to leave misfortune behind and invite fresh luck.',
  },
  daikyo: {
    tier: 'daikyo',
    kanji: '大凶',
    romaji: 'Daikyō',
    english: 'Great Caution',
    baseWeight: 2,
    accentHex: '#2E2926',
    badgeBgHex: '#DDD7CE',
    isUnlucky: true,
    etiquetteNote: 'Tie this rare slip to the shrine rack so the wind carries its weight away. Classic wisdom says luck can only rise from here!',
  },
};

interface TierContentPack {
  verses: string[][];
  summaries: string[];
  clauses: Record<OmikujiClause['key'], string[]>;
  colors: Array<{ name: string; kanji: string; hex: string }>;
  items: Array<{ name: string; note: string }>;
}

const CONTENT: Record<FortuneTier, TierContentPack> = {
  daikichi: {
    verses: [
      ['After winter frost dissolves in light,', 'Plum blossoms greet the northern breeze;', 'A path long dreamed now opens bright,', 'With warm winds swaying through the trees.'],
      ['The lantern glows above the torii gate,', 'Each quiet step has carved a golden road;', 'No need to doubt or hesitate,', 'Trust grace to lift the heaviest load.'],
    ],
    summaries: [
      'A radiant blessing for Reiwa 9. Long-held efforts bloom naturally. Lead with humility so good fortune endures.',
      'Your skies stand clear. Meet unexpected invitations with an open heart and generous spirit.',
    ],
    clauses: {
      wish: ['Fulfilled smoothly. Keep your heart generous and steady.', 'Arrives sooner than expected when shared with goodwill.'],
      love: ['Warm harmony blossoms; speak honestly and treasure shared time.', 'A sincere encounter brightens the year ahead.'],
      study: ['Deep focus yields standout results. Trust your preparation.', 'Breakthrough clarity arrives after steady spring review.'],
      commerce: ['Ventures expand healthily; choose lasting quality over rush.', 'Good timing and honest terms multiply returns.'],
      health: ['Bright vitality. Keep morning light and steady rest as anchors.', 'Swift recovery and renewed stamina through the seasons.'],
      travel: ['Joyful and smooth. Memories made far from home refresh the spirit.', 'Favorable journeys, especially toward your Kippōi.'],
      lost: ['Reappears near a bright shelf or from a helpful friend.', 'Turns up sooner than you fear once you pause and look calmly.'],
      awaited: ['Arrives with good tidings and laughter.', 'Brings welcome news from an unexpected angle.'],
    },
    colors: [
      { name: 'Vermilion (Shu-iro)', kanji: '朱色', hex: '#C83E2B' },
      { name: 'Gold Leaf (Kinpaku)', kanji: '金色', hex: '#B88B32' },
    ],
    items: [
      { name: 'Cedar Omamori', note: 'Carry beside your keys to keep intentions grounded.' },
      { name: 'Red Daruma Pin', note: 'Paint one dream clearly at the start of 2027.' },
    ],
  },
  chukichi: {
    verses: [
      ['Cloud shadows part across the eastern hill,', 'Revealing rivers calm and wide;', 'Walk patiently with earnest will,', 'And every tide turns to your side.'],
      ['A bell rings softly through the cedar grove,', 'Its echo travels crisp and true;', 'Kind words and craft in equal trove', 'Bring quiet triumphs back to you.'],
    ],
    summaries: [
      'A gracious, rising fortune. Consistency beats haste, and steady care turns promising sparks into lasting warmth.',
      'Reliable momentum walks beside you. Welcome wise counsel and celebrate incremental milestones.',
    ],
    clauses: {
      wish: ['Comes true step by step. Patience seals the outcome.', 'Favorable when pursued cleanly without shortcuts.'],
      love: ['Deepens naturally through kindness and unhurried listening.', 'Good prospects; let trust grow before rushing promises.'],
      study: ['Strong, steady progress. Keep notes organized and review weekly.', 'Mentors notice your quiet diligence.'],
      commerce: ['Balanced profits; reinvest wisely into craft and reputation.', 'Clear agreements keep momentum dependable.'],
      health: ['Good condition overall; guard against late nights in autumn.', 'Restorative routines pay off generously.'],
      travel: ['Pleasant and refreshing. Plan light and leave room for discovery.', 'Smooth journeys with rewarding detours.'],
      lost: ['Found close to everyday papers or a pocket you overlooked.', 'Appears quietly when you retrace your morning steps.'],
      awaited: ['On their way: slight delay, warm reunion.', 'Brings reassuring news before the season turns.'],
    },
    colors: [
      { name: 'Warm Amber (Kohaku)', kanji: '琥珀', hex: '#B88B32' },
      { name: 'Deep Pine (Matsu)', kanji: '松葉', hex: '#2D5A3D' },
    ],
    items: [
      { name: 'Fountain Pen', note: 'Write one clear promise for each quarter of 2027.' },
      { name: 'Yuzu Handkerchief', note: 'Fresh citrus scent clears hesitation on busy days.' },
    ],
  },
  shokichi: {
    verses: [
      ['Beneath the snow a tender camellia wakes,', 'Unbothered by the lingering chill;', 'Small kindnesses a fortune makes', 'When kept with grace and quiet skill.'],
      ['A paper lantern lights a narrow lane,', 'Enough to see the stone ahead;', 'Walk gladly in the sun and rain,', 'Soft peace outweighs the noise you dread.'],
    ],
    summaries: [
      'A gentle, reassuring blessing. Everyday habits like warm tea, kept promises, and honest rest quietly turn 2027 lucky.',
      'Progress unfolds softly rather than loudly. Small joys compound wonderfully over the months.',
    ],
    clauses: {
      wish: ['Partially fulfilled now, ripening nicely toward autumn.', 'Modest wishes come true swiftly when grounded in care.'],
      love: ['Sincere warmth grows from ordinary, attentive gestures.', 'Take it slow. Clarity arrives by early summer.'],
      study: ['Daily 30-minute habits beat late cramming every time.', 'Quiet focus restores confidence.'],
      commerce: ['Steady equilibrium; skip flashy bets and favor loyal ties.', 'Small savings add up impressively by December.'],
      health: ['Stable; stretch daily and warm your shoulders in winter.', 'Gentle walking clears both mind and mood.'],
      travel: ['Short restorative trips bring the sweetest relief.', 'Better to stay simple than overpack your itinerary.'],
      lost: ['Still nearby. Check beneath folded cloth or desk corners.', 'May return once the room is tidied.'],
      awaited: ['Arrives quietly when least pressured.', 'Expect a thoughtful message soon.'],
    },
    colors: [
      { name: 'Sage Pine (Wakakusa)', kanji: '若草', hex: '#4F7B58' },
      { name: 'Washi Cream', kanji: '生成', hex: '#E6DEC8' },
    ],
    items: [
      { name: 'Ceramic Tea Cup', note: 'Pause for five quiet minutes before starting big tasks.' },
      { name: 'Linen Bookmark', note: 'Marks steady progress across books and seasons.' },
    ],
  },
  kichi: {
    verses: [
      ['The river mirrors neither storm nor flame,', 'It bends around the mossy stone;', 'Stay steady, speak without quick blame,', 'And peace becomes your cornerstone.'],
      ['Clear dew collects upon the bamboo leaf,', 'Before the morning sun climbs high;', 'Keep simple faith, release old grief,', 'And watch uncertain shadows fly.'],
    ],
    summaries: [
      'A balanced, grounded blessing. Fortune follows integrity. Tend what stands right in front of you.',
      'Neither rushed nor stalled. Your calm judgment is your strongest talisman in 2027.',
    ],
    clauses: {
      wish: ['Granted in right timing. Prepare patiently rather than forcing.', 'Aligns gracefully when your aim stays sincere.'],
      love: ['Steady harmony; honesty keeps minor ripples small.', 'Good match when values align over surface sparkle.'],
      study: ['Solid footing. Ask clarifying questions early.', 'Methodical work brings dependable outcomes.'],
      commerce: ['Fair gains; prioritize trust and transparent numbers.', 'Avoid unnecessary debt and stay nimble.'],
      health: ['Balanced. Hydrate well and respect seasonal transitions.', 'Moderate exercise steadies your rhythm.'],
      travel: ['Safe and enjoyable when plans are confirmed ahead.', 'Short weekend escapes recharge your clarity.'],
      lost: ['Likely found indoors near familiar belongings.', 'Ask calmly. Someone may have set it aside safely.'],
      awaited: ['Will appear with calm, helpful news.', 'Timing is slightly unhurried but dependable.'],
    },
    colors: [
      { name: 'Indigo (Ai-iro)', kanji: '藍色', hex: '#2B3A55' },
      { name: 'Slate Mist', kanji: '鼠色', hex: '#63707E' },
    ],
    items: [
      { name: 'Pocket Notebook', note: 'Captures quiet insights before they drift.' },
      { name: 'Wooden Chopstick Rest', note: 'Reminders to slow down and savor nourishment.' },
    ],
  },
  suekichi: {
    verses: [
      ['The plum bud sleeps inside the January breeze,', 'Yet spring already warms its core;', 'Let patience tend the quiet seeds,', 'Rich blossoms wait outside your door.'],
      ['Though fog hangs low across the morning bay,', 'The lighthouse steady guides the oar;', 'Keep rowing faithfully each day;', 'Clear gold awaits the autumn shore.'],
    ],
    summaries: [
      'A late-blooming blessing. Early months ask for patience and preparation; your warmest rewards ripen later in 2027.',
      'Quiet groundwork now sets up a joyful harvest. Trust slow growth over instant answers.',
    ],
    clauses: {
      wish: ['Delayed at first, blooming warmly in the second half of 2027.', 'Hold steady. Early setbacks clear space for a better answer.'],
      love: ['Slow burn grows deeply; let friendship lay the groundwork.', 'Resist overthinking texts. Time clarifies feelings.'],
      study: ['Build fundamentals now; breakthroughs arrive later this year.', 'Consistency turns frustration into fluency.'],
      commerce: ['Hold reserves in spring; better opportunities emerge after summer.', 'Focus on tightening expenses and quality.'],
      health: ['Mind fatigue and sleep rhythm. Gentle pacing is golden.', 'Warm foods and steady rest build autumn vigor.'],
      travel: ['Postpone rushed leaps; well-planned trips go smoothly later.', 'Choose restorative spots over packed schedules.'],
      lost: ['Delayed. May turn up after a seasonal clean-out.', 'Don’t rush; it surfaces unexpectedly.'],
      awaited: ['Delayed slightly, yet still worth waiting for.', 'A message arrives later than expected with warmth.'],
    },
    colors: [
      { name: 'Wisteria Gray (Fuji-nezu)', kanji: '藤鼠', hex: '#6D687E' },
      { name: 'Warm Clay', kanji: '土色', hex: '#8A735B' },
    ],
    items: [
      { name: 'Washi Envelope', note: 'Save spare notes or wishes to open in December 2027.' },
      { name: 'Brass Keychain', note: 'Small weight reminds you not to rush locked doors.' },
    ],
  },
  kyo: {
    verses: [
      ['The north wind bends the slender cedar bough,', 'Yet roots hold deeper in the earth;', 'Guard quiet strength and pause right now,', 'Calm shelter gives new luck its birth.'],
      ['When rain blurs lanterns by the shrine stone wall,', 'Wait safely underneath the eave;', 'To pause before a sudden fall', 'Is wisest fortune to receive.'],
    ],
    summaries: [
      'A gentle caution, not a curse! Slow down, simplify plans, and tie this slip to the Musubidokoro rack to let worry go.',
      '2027 asks for extra mindfulness around rushed promises and fatigue. Prudence turns caution into protection.',
    ],
    clauses: {
      wish: ['Wait before pushing. Revisit after refining your plan.', 'Patience protects you from a hasty detour.'],
      love: ['Pause heated words; listen twice before reacting.', 'Give space so true intentions become unmistakable.'],
      study: ['Go back to basics and check careless details twice.', 'Steady rest restores sharp recall.'],
      commerce: ['Avoid risky gambles or lending loosely right now.', 'Safeguard reserves and stick to proven paths.'],
      health: ['Prioritize sleep, warmth, and timely checkups.', 'Do not brush off quiet warning signs of burnout.'],
      travel: ['Skip rushed itineraries and double-check every booking.', 'Stay closer to home if energy feels thin.'],
      lost: ['Hard to locate quickly. Calmly check transit or jackets.', 'Accept small losses lightly so peace stays intact.'],
      awaited: ['Delayed; avoid waiting passively without checking in.', 'Plans shift. Keep your own schedule gentle.'],
    },
    colors: [
      { name: 'Charcoal Sumi', kanji: '墨色', hex: '#3A3532' },
      { name: 'Pure Salt White', kanji: '白', hex: '#EAE6DD' },
    ],
    items: [
      { name: 'Warm Scarf', note: 'Traditional Yakuyoke nod: wrap warmth around your neck.' },
      { name: 'Purifying Bath Salt', note: 'Reset tired energy gently after long weeks.' },
    ],
  },
  daikyo: {
    verses: [
      ['Even the deepest night before the dawn', 'Must yield at last to silver light;', 'Tie sorrow where the wind is drawn,', 'From bottom slopes, all steps climb bright.'],
      ['The storm breaks once upon the ancient stone,', 'Then leaves the temple garden clean;', 'Walk humbly, you are not alone,', 'And brighter mornings will be seen.'],
    ],
    summaries: [
      'The rarest omikuji slip (only ~2% of draws!). Japanese shrine lore says tying Daikyō clears the air so fortune can only rise upward from here.',
      'A dramatic wake-up bell for mindfulness. Protect your energy, double-check commitments, and release the weight on the tying rack.',
    ],
    clauses: {
      wish: ['Set aside urgency. Quiet recalibration shields you from regret.', 'Delay major leaps until your footing feels rock-solid.'],
      love: ['Practice gentle patience and avoid ultimatums.', 'Protect mutual respect even in disagreement.'],
      study: ['Strip back distractions and rebuild from foundational steps.', 'Ask for guidance rather than carrying stress alone.'],
      commerce: ['Strictly avoid speculation or hasty contracts this season.', 'Conservative care keeps everything safe and intact.'],
      health: ['Make rest non-negotiable and schedule preventive care.', 'Treat calm sleep as your highest priority.'],
      travel: ['Postpone risky trips if feasible; travel lightly with extra buffer time.', 'Stay mindful of personal belongings.'],
      lost: ['Unlikely to return soon. Safeguard essentials closely.', 'Let go of worry over what cannot be changed.'],
      awaited: ['Unlikely to arrive as planned; stay flexible and self-reliant.', 'Time clears misunderstandings eventually.'],
    },
    colors: [
      { name: 'Camellia Red', kanji: '椿', hex: '#9E2A1C' },
      { name: 'Pure White', kanji: '白', hex: '#F3EFE6' },
    ],
    items: [
      { name: 'Seven-Color Charm', note: 'Traditional Nanairo Yakuyoke symbol to turn heavy luck light.' },
      { name: 'Roasted Barley Tea', note: 'Caffeine-free warmth to steady nerves and sleep.' },
    ],
  },
};

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Computes gentle birthdate-weighted omikuji probabilities.
 * Preserves authentic shrine proportions (~16/20/20/20/14/8/2) with subtle shifts
 * from the user's 2027 Nine Star Ki rank and 丁未 Eto affinity.
 */
export function computeOmikujiWeights(
  nineStarRank: number,
  etoRating: number
): Record<FortuneTier, number> {
  // Subtle nudge in range [-1, +1]
  const starDelta = (5 - nineStarRank) / 4; // #1 -> +1, #5 -> 0, #9 -> -1
  const etoDelta = (etoRating - 3) / 2; // 5 -> +1, 3 -> 0, 2 -> -0.5
  const nudge = starDelta * 0.65 + etoDelta * 0.35; // [-1, +1]

  const raw: Record<FortuneTier, number> = {
    daikichi: Math.max(8, Math.round(TIER_META.daikichi.baseWeight + nudge * 5)),
    chukichi: Math.max(12, Math.round(TIER_META.chukichi.baseWeight + nudge * 3)),
    shokichi: TIER_META.shokichi.baseWeight,
    kichi: TIER_META.kichi.baseWeight,
    suekichi: Math.max(8, Math.round(TIER_META.suekichi.baseWeight - nudge * 2)),
    kyo: Math.max(4, Math.round(TIER_META.kyo.baseWeight - nudge * 3)),
    daikyo: Math.max(1, Math.round(TIER_META.daikyo.baseWeight - nudge * 1)),
  };

  return raw;
}

export function buildSlipFromSeed(
  profile: Full2027Profile,
  tier: FortuneTier,
  stickNumber: number,
  variantSeed: number,
  isOfficial: boolean
): OmikujiSlip {
  const tierMeta = TIER_META[tier];
  const pack = CONTENT[tier];
  const rand = mulberry32(variantSeed * 7919 + stickNumber * 101 + tier.length * 17);
  const pick = <T,>(arr: T[]): T => arr[Math.floor(rand() * arr.length)];

  const verseLines = pick(pack.verses);
  const summary = pick(pack.summaries);

  const clauseDefs: Array<{
    key: OmikujiClause['key'];
    labelEn: string;
    labelKanji: string;
    labelRomaji: string;
  }> = [
    { key: 'wish', labelEn: 'Wishes', labelKanji: '願望', labelRomaji: 'Ganbō' },
    { key: 'love', labelEn: 'Love & Bonds', labelKanji: '恋愛', labelRomaji: 'Ren’ai' },
    { key: 'study', labelEn: 'Study & Craft', labelKanji: '学問', labelRomaji: 'Gakumon' },
    { key: 'commerce', labelEn: 'Work & Wealth', labelKanji: '商売', labelRomaji: 'Shōbai' },
    { key: 'health', labelEn: 'Health', labelKanji: '病気', labelRomaji: 'Byōki' },
    { key: 'travel', labelEn: 'Travel', labelKanji: '旅行', labelRomaji: 'Ryokō' },
    { key: 'lost', labelEn: 'Lost Items', labelKanji: '失物', labelRomaji: 'Usemono' },
    { key: 'awaited', labelEn: 'Awaited Person', labelKanji: '待人', labelRomaji: 'Machibito' },
  ];

  const clauses: OmikujiClause[] = clauseDefs.map((def) => ({
    ...def,
    text: pick(pack.clauses[def.key]),
  }));

  const kippoi = profile.nineStar.kippoiDirections;
  const luckyDirection =
    kippoi.length > 0
      ? (() => {
          const d = pick(kippoi);
          return {
            label: `${d.labelEn} (${d.labelKanji})`,
            kanji: d.labelKanji,
            note: `Your 2027 Kippōi via ${d.starKanji} · Also face NNW (345° Ehō) on Setsubun.`,
          };
        })()
      : {
          label: 'NNW slightly N (北北西やや北)',
          kanji: '恵方',
          note: '2027 universal Ehō (345°) for the Yin Fire Goat year (丁未).',
        };

  const weights = profile.weightBreakdown;
  const totalWeight = TIER_ORDER.reduce((sum, t) => sum + weights[t], 0);
  const probabilityOddsPct = Number(((weights[tier] / totalWeight) * 100).toFixed(1));

  return {
    tier,
    tierMeta,
    stickNumber,
    variantSeed,
    isOfficial,
    verseLines,
    verseTranslationNote: 'Inspired by classical waka (和歌) shrine verse',
    summary,
    clauses,
    luckyColor: pick(pack.colors),
    luckyItem: pick(pack.items),
    luckyDirection,
    probabilityOddsPct,
  };
}

export function drawOmikuji(
  profile: Full2027Profile,
  isOfficial: boolean,
  rng: () => number = Math.random
): OmikujiSlip {
  const weights = profile.weightBreakdown;
  const totalWeight = TIER_ORDER.reduce((sum, t) => sum + weights[t], 0);
  let cursor = rng() * totalWeight;
  let chosen: FortuneTier = 'kichi';

  for (const tier of TIER_ORDER) {
    cursor -= weights[tier];
    if (cursor <= 0) {
      chosen = tier;
      break;
    }
  }

  const stickNumber = Math.floor(rng() * 100) + 1;
  const variantSeed = Math.floor(rng() * 9999) + 1;

  return buildSlipFromSeed(profile, chosen, stickNumber, variantSeed, isOfficial);
}
