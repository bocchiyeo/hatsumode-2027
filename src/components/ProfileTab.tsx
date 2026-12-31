import { AlertTriangle, Award, Compass, ShieldCheck, Star } from 'lucide-react';
import { NINE_STARS, type BloodTypeOption, type Full2027Profile, type GenderOption } from '../engine';

interface ProfileTabProps {
  profile: Full2027Profile;
  isSharedView: boolean;
  onUpdateOptional: (patch: { gender?: GenderOption; bloodType?: BloodTypeOption }) => void;
}

const ORDERED_STARS = Object.values(NINE_STARS).sort((a, b) => a.rank2027 - b.rank2027);

export function ProfileTab({ profile, isSharedView, onUpdateOptional }: ProfileTabProps) {
  const { nineStar, eto, yakudoshi, saikyoRank, zodiac } = profile;

  const isYakuActive =
    yakudoshi.stage === 'mae' ||
    yakudoshi.stage === 'hon' ||
    yakudoshi.stage === 'taiyaku' ||
    yakudoshi.stage === 'ato';

  return (
    <div className="space-y-5 animate-soft-fade-up">
      {/* Top 2x2 Almanac Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {/* Nine Star Ki Card */}
        <div className="washi-panel rounded-2xl p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-sumi-faint uppercase">
                Nine Star Ki · 九星気学
              </p>
              <h3 className="mt-1 font-serif-jp text-2xl font-bold text-sumi">
                {nineStar.kanji}
              </h3>
              <p className="text-xs font-medium text-sumi-muted">
                {nineStar.romaji} · {nineStar.english}
              </p>
            </div>
            <div className="text-right">
              <span
                className="inline-flex items-center rounded-full px-3 py-1 text-xs font-bold text-washi shadow-xs"
                style={{ backgroundColor: nineStar.colorHex }}
              >
                #{nineStar.rank2027} of 9
              </span>
              <p className="mt-1 text-[11px] text-sumi-muted">
                {nineStar.palaceKanji} ({nineStar.palaceRomaji})
              </p>
            </div>
          </div>

          {nineStar.isHappoFusagari && (
            <div className="mt-3 rounded-lg border border-shu/35 bg-shu-soft/65 px-3 py-2 text-xs text-sumi">
              <strong className="font-serif-jp text-shu">八方塞がり (Happō-fusagari):</strong>{' '}
              Your star sits at the 2027 Center Palace (中宮). Favor inner clarity, repair, and
              steady review over drastic leaps.
            </div>
          )}

          <p className="mt-3 text-sm font-semibold text-cedar">{nineStar.theme2027}</p>
          <p className="mt-1.5 text-xs leading-relaxed text-sumi-muted">{nineStar.summary2027}</p>
          <p className="mt-2 rounded-lg bg-washi-deep/70 px-3 py-2 text-xs leading-relaxed text-sumi">
            <strong>2027 Guidance:</strong> {nineStar.advice2027}
          </p>

          {nineStar.risshun.isBeforeRisshun && (
            <p className="mt-2.5 text-[11px] text-cedar">
              ※ Calculated with effective year <strong>{nineStar.risshun.effectiveYear}</strong>{' '}
              (born before Feb {nineStar.risshun.risshunDay} 立春).
            </p>
          )}
        </div>

        {/* 2027 Eto Affinity Card */}
        <div className="washi-panel rounded-2xl p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-sumi-faint uppercase">
                Sexagenary Year · 干支
              </p>
              <h3 className="mt-1 font-serif-jp text-2xl font-bold text-sumi">
                {eto.fullKanji}{' '}
                <span className="font-sans text-base font-semibold text-sumi-muted">
                  ({eto.animalEn})
                </span>
              </h3>
              <p className="text-xs font-medium text-sumi-muted">
                {eto.fullRomaji} · {eto.stemPolarity}{' '}
                {eto.stemElement.charAt(0).toUpperCase() + eto.stemElement.slice(1)}
              </p>
            </div>
            <div className="text-right">
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                  eto.affinity2027.rating >= 4
                    ? 'bg-pine-soft text-pine'
                    : eto.affinity2027.rating === 3
                    ? 'bg-kinpaku-soft text-cedar'
                    : 'bg-shu-soft text-shu-dark'
                }`}
              >
                {eto.affinity2027.badgeKanji}
              </span>
              <div className="mt-1.5 flex justify-end gap-0.5 text-kinpaku">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i <= eto.affinity2027.rating ? 'fill-current' : 'opacity-25'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <p className="mt-3 text-sm font-semibold text-sumi">
            vs. 2027 丁未 (Fire Goat): {eto.affinity2027.title}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-sumi-muted">
            {eto.affinity2027.summary}
          </p>
          <p className="mt-2 rounded-lg bg-washi-deep/70 px-3 py-2 text-xs leading-relaxed text-sumi">
            <strong>2027 Tip:</strong> {eto.affinity2027.advice}
          </p>
        </div>

        {/* Yakudoshi Card */}
        <div className="washi-panel rounded-2xl p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-sumi-faint uppercase">
                Calamity Year Check · 厄年
              </p>
              <h3 className="mt-1 font-serif-jp text-xl font-bold text-sumi">
                {yakudoshi.title}
              </h3>
              <p className="text-xs font-medium text-sumi-muted">
                2027 Kazoe-doshi (数え年): <strong className="text-sumi">{yakudoshi.kazoeDoshi}</strong>
              </p>
            </div>
            <span
              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                isYakuActive
                  ? 'bg-shu-soft text-shu'
                  : yakudoshi.stage === 'skipped'
                  ? 'bg-washi-deep text-sumi-muted'
                  : 'bg-pine-soft text-pine'
              }`}
            >
              {isYakuActive ? (
                <AlertTriangle className="h-3.5 w-3.5" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5" />
              )}
              <span>{yakudoshi.stageKanji}</span>
            </span>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-sumi-muted">{yakudoshi.summary}</p>

          {yakudoshi.stage === 'skipped' && !isSharedView ? (
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onUpdateOptional({ gender: 'female' })}
                className="rounded-lg border border-cedar/25 bg-washi px-3 py-1.5 text-xs font-semibold text-sumi hover:border-shu hover:text-shu"
              >
                Check Women’s (19·33·37·61)
              </button>
              <button
                type="button"
                onClick={() => onUpdateOptional({ gender: 'male' })}
                className="rounded-lg border border-cedar/25 bg-washi px-3 py-1.5 text-xs font-semibold text-sumi hover:border-shu hover:text-shu"
              >
                Check Men’s (25·42·61)
              </button>
            </div>
          ) : (
            yakudoshi.yakuyokeTips.length > 0 && (
              <ul className="mt-3 space-y-1.5 rounded-lg bg-washi-deep/70 p-3 text-xs leading-relaxed text-sumi">
                {yakudoshi.yakuyokeTips.map((tip, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-shu">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            )
          )}

          {yakudoshi.earlyBirthNote && (
            <p className="mt-2.5 text-[11px] text-cedar">{yakudoshi.earlyBirthNote}</p>
          )}
        </div>

        {/* 576-Way Saikyo Rank Card */}
        <div className="washi-panel rounded-2xl p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-sumi-faint uppercase">
                New Year TV Rank · 最強運ランキング
              </p>
              <h3 className="mt-1 font-serif-jp text-xl font-bold text-sumi">
                {saikyoRank ? (
                  <>
                    #{saikyoRank.rank}{' '}
                    <span className="font-sans text-sm font-medium text-sumi-muted">
                      / 576 ({saikyoRank.percentileLabel})
                    </span>
                  </>
                ) : (
                  `${zodiac.symbol} ${zodiac.name} (${zodiac.kanji})`
                )}
              </h3>
              <p className="text-xs font-medium text-sumi-muted">
                {saikyoRank
                  ? `${saikyoRank.zodiacSymbol} ${saikyoRank.zodiacName} × ${saikyoRank.etoAnimalEn} × Type ${saikyoRank.bloodType}`
                  : '12 Zodiac × 12 Eto × 4 Blood Types'}
              </p>
            </div>
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-soft text-indigo">
              {saikyoRank ? <Award className="h-5 w-5" /> : <Compass className="h-5 w-5" />}
            </span>
          </div>

          {saikyoRank ? (
            <>
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-washi-deep">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo via-kinpaku to-shu transition-all duration-500"
                  style={{ width: `${Math.max(4, Math.round(((576 - saikyoRank.rank + 1) / 576) * 100))}%` }}
                />
              </div>
              <p className="mt-3 text-sm font-semibold text-indigo">{saikyoRank.headline}</p>
              <p className="mt-1 text-xs leading-relaxed text-sumi-muted">
                {saikyoRank.commentary}
              </p>
            </>
          ) : (
            <div className="mt-3">
              <p className="text-xs leading-relaxed text-sumi-muted">
                {isSharedView
                  ? 'Blood type was left unspecified on this shared 2027 slip.'
                  : 'Choose a blood type below to unlock your deterministic 2027 rank out of 576 combinations (inspired by Japan’s classic New Year’s morning TV specials).'}
              </p>
              {!isSharedView && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {(['A', 'B', 'O', 'AB'] as const).map((bt) => (
                    <button
                      key={bt}
                      type="button"
                      onClick={() => onUpdateOptional({ bloodType: bt })}
                      className="rounded-lg border border-cedar/25 bg-washi px-3.5 py-1.5 text-xs font-bold text-sumi hover:border-indigo hover:bg-indigo-soft hover:text-indigo"
                    >
                      Type {bt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Full 2027 Nine Star Ki Ranking Ladder */}
      <div className="washi-panel rounded-2xl p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-serif-jp text-lg font-bold text-sumi">
              2027 Nine Star Ki Ranking <span className="text-shu">令和九年 運勢順</span>
            </h3>
            <p className="text-xs text-sumi-muted">
              Complete annual placement with 九紫火星 (Nine Purple Fire) seated in the Center Palace.
            </p>
          </div>
          <span className="text-[11px] font-medium text-sumi-faint">
            Effective Feb 4, 2027 10:46 JST
          </span>
        </div>

        <div className="grid gap-2 sm:grid-cols-3">
          {ORDERED_STARS.map((star) => {
            const isMine = star.number === nineStar.number;
            return (
              <div
                key={star.number}
                className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs transition ${
                  isMine
                    ? 'border-shu bg-shu-soft/65 shadow-sm ring-1 ring-shu/25'
                    : 'border-cedar/15 bg-washi/60'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                      isMine ? 'bg-shu text-washi' : 'bg-washi-deep text-sumi'
                    }`}
                  >
                    {star.rank2027}
                  </span>
                  <div>
                    <div className="font-serif-jp font-bold text-sumi">
                      {star.kanji}
                      {isMine && (
                        <span className="ml-1.5 font-sans text-[10px] font-bold text-shu">YOU</span>
                      )}
                    </div>
                    <div className="text-[10px] text-sumi-muted">{star.palaceKanji} · {star.theme2027.split('·')[0].trim()}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
