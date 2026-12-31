import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, HeartHandshake, RefreshCw, Sun } from 'lucide-react';
import {
  calculateCompatibility2027,
  calculateEto,
  calculateNineStarProfile,
  isValidBirthDate,
} from '../engine';
import { ShrineDatePicker, type ShrineDatePickerHandle } from './ShrineDatePicker';

interface CompatibilityTabProps {
  primaryBirthDate: string;
}

function getScrollBehavior(): ScrollBehavior {
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return 'auto';
  }
  return 'smooth';
}

export function CompatibilityTab({ primaryBirthDate }: CompatibilityTabProps) {
  const [draftPartnerDate, setDraftPartnerDate] = useState('1998-09-22');
  const [checkedPartnerDate, setCheckedPartnerDate] = useState<string | null>(null);
  const [scrollTick, setScrollTick] = useState(0);
  const partnerPickerRef = useRef<ShrineDatePickerHandle>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const primarySummary = useMemo(() => {
    if (!isValidBirthDate(primaryBirthDate)) return null;
    return {
      eto: calculateEto(primaryBirthDate),
      star: calculateNineStarProfile(primaryBirthDate),
    };
  }, [primaryBirthDate]);

  const partnerSummary = useMemo(() => {
    if (!isValidBirthDate(draftPartnerDate)) return null;
    return {
      eto: calculateEto(draftPartnerDate),
      star: calculateNineStarProfile(draftPartnerDate),
    };
  }, [draftPartnerDate]);

  const isDraftValid = isValidBirthDate(draftPartnerDate);
  const isDirty = checkedPartnerDate !== null && draftPartnerDate !== checkedPartnerDate;

  const result = useMemo(() => {
    if (!checkedPartnerDate) return null;
    if (!isValidBirthDate(primaryBirthDate) || !isValidBirthDate(checkedPartnerDate)) return null;
    return calculateCompatibility2027(primaryBirthDate, checkedPartnerDate);
  }, [primaryBirthDate, checkedPartnerDate]);

  useEffect(() => {
    if (scrollTick === 0 || !result) return;
    resultRef.current?.scrollIntoView({ behavior: getScrollBehavior(), block: 'nearest' });
  }, [scrollTick, result]);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isDraftValid) {
      partnerPickerRef.current?.focus();
      return;
    }
    setCheckedPartnerDate(draftPartnerDate);
    setScrollTick((t) => t + 1);
  };

  const handleCompareAnother = () => {
    partnerPickerRef.current?.scrollIntoView({ behavior: getScrollBehavior(), block: 'center' });
    partnerPickerRef.current?.focus();
  };

  return (
    <div className="space-y-5 animate-soft-fade-up">
      <form onSubmit={handleCheck} className="washi-panel rounded-2xl p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <HeartHandshake className="h-5 w-5 text-shu" />
          <div>
            <h3 className="font-serif-jp text-lg font-bold text-sumi">
              Compare Eto (干支) &amp; Five-Element Harmony
            </h3>
            <p className="text-xs text-sumi-muted">
              Nine Star Ki (五行 Gogyō) and twelve-branch compatibility side by side.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="min-w-0 rounded-xl border border-cedar/15 bg-washi/70 p-3.5">
            <span
              id="primary-date-label"
              className="mb-1.5 block text-[11px] font-semibold tracking-wider text-sumi-faint uppercase"
            >
              Your Birthdate
            </span>
            <ShrineDatePicker
              id="primary-date-display"
              labelId="primary-date-label"
              value={primaryBirthDate}
              readOnly
              compact
            />
            {primarySummary && (
              <p className="mt-1.5 text-xs text-sumi-muted">
                {primarySummary.eto.fullKanji} {primarySummary.eto.animalEn} ·{' '}
                {primarySummary.star.kanji}
              </p>
            )}
          </div>

          <div className="min-w-0 rounded-xl border border-shu/25 bg-washi p-3.5">
            <label
              id="partner-date-label"
              htmlFor="partner-date-year"
              className="mb-1.5 block text-[11px] font-semibold tracking-wider text-shu uppercase"
            >
              Second Person’s Birthdate
            </label>
            <ShrineDatePicker
              ref={partnerPickerRef}
              id="partner-date"
              labelId="partner-date-label"
              value={draftPartnerDate}
              onChange={setDraftPartnerDate}
              compact
            />
            {partnerSummary ? (
              <p className="mt-1.5 text-xs text-sumi-muted">
                {partnerSummary.eto.fullKanji} {partnerSummary.eto.animalEn} ·{' '}
                {partnerSummary.star.kanji}
              </p>
            ) : (
              <p className="mt-1.5 text-xs font-medium text-shu">
                Enter a valid birthdate between 1900 and 2027.
              </p>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-sumi-muted">
            {checkedPartnerDate === null && isDraftValid && (
              <span>Adjust the second date above, then continue to view your 2027 match.</span>
            )}
            {isDirty && isDraftValid && (
              <span className="font-medium text-shu">
                Date changed. Click Update Compatibility to refresh the reading.
              </span>
            )}
            {!isDraftValid && (
              <span className="font-medium text-shu">
                Please fix the second birthdate above to run the comparison.
              </span>
            )}
            {checkedPartnerDate !== null && !isDirty && isDraftValid && (
              <span className="inline-flex items-center gap-1.5 font-medium text-pine">
                <Check className="h-3.5 w-3.5" />
                Showing 2027 result for this date
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={!isDraftValid}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-shu/40 disabled:cursor-not-allowed disabled:opacity-50 ${
              checkedPartnerDate === null || isDirty
                ? 'bg-shu text-washi hover:bg-shu-dark'
                : 'border border-cedar/25 bg-washi-deep text-sumi hover:border-shu/40 hover:text-shu'
            }`}
          >
            {checkedPartnerDate === null ? (
              <>
                <span>Check 2027 Compatibility</span>
                <ArrowRight className="h-4 w-4" />
              </>
            ) : isDirty ? (
              <>
                <span>Update Compatibility</span>
                <ArrowRight className="h-4 w-4" />
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4" />
                <span>Recalculate</span>
              </>
            )}
          </button>
        </div>
      </form>

      {result ? (
        <div
          ref={resultRef}
          className={`washi-panel scroll-mt-20 rounded-2xl p-5 transition sm:p-6 animate-soft-fade-up ${
            isDirty ? 'border-kinpaku/50 opacity-85' : ''
          }`}
        >
          {/* Score Header */}
          <div className="flex flex-col items-center gap-3 border-b border-cedar/15 pb-5 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-kinpaku-soft px-3 py-0.5 text-xs font-bold text-cedar">
                  <Sun className="h-3.5 w-3.5 text-kinpaku" />
                  {result.tierLabel}
                </span>
                {isDirty && (
                  <span className="rounded-full bg-shu-soft px-2.5 py-0.5 text-[11px] font-semibold text-shu">
                    Showing previous check ({checkedPartnerDate})
                  </span>
                )}
              </div>
              <h4 className="mt-2 font-serif-jp text-2xl font-bold text-sumi">
                {result.headline}
              </h4>
              <p className="text-xs text-sumi-muted">
                {result.personA.eto.animalEn} ({result.personA.eto.branchKanji}) ×{' '}
                {result.personB.eto.animalEn} ({result.personB.eto.branchKanji}) ·{' '}
                {result.personA.star.elementKanji} × {result.personB.star.elementKanji} · Checked{' '}
                <span className="font-medium text-sumi">{checkedPartnerDate}</span>
              </p>
            </div>

            <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-4 border-shu/25 bg-washi shadow-inner">
              <span className="font-serif-jp text-3xl font-extrabold text-shu">
                {result.score}
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-sumi-faint uppercase">
                / 100
              </span>
            </div>
          </div>

          {/* Two Pillar Breakdown */}
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-cedar/15 bg-washi/65 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-sumi">Eto Bond · 干支相性</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    result.etoRelation.tone === 'great'
                      ? 'bg-pine-soft text-pine'
                      : result.etoRelation.tone === 'good'
                      ? 'bg-kinpaku-soft text-cedar'
                      : result.etoRelation.tone === 'caution'
                      ? 'bg-shu-soft text-shu'
                      : 'bg-washi-deep text-sumi-muted'
                  }`}
                >
                  {result.etoRelation.kanji} {result.etoRelation.romaji}
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold text-sumi">{result.etoRelation.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-sumi-muted">
                {result.etoRelation.explanation}
              </p>
            </div>

            <div className="rounded-xl border border-cedar/15 bg-washi/65 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-sumi">Five Elements · 五行相性</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    result.elementRelation.tone === 'great'
                      ? 'bg-pine-soft text-pine'
                      : result.elementRelation.tone === 'good'
                      ? 'bg-kinpaku-soft text-cedar'
                      : 'bg-shu-soft text-shu'
                  }`}
                >
                  {result.elementRelation.kanji} {result.elementRelation.romaji}
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold text-sumi">
                {result.elementRelation.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-sumi-muted">
                {result.elementRelation.explanation}
              </p>
            </div>
          </div>

          {/* 2027 Shared Guidance */}
          <div className="mt-4 flex flex-col gap-3 rounded-xl border border-kinpaku/35 bg-kinpaku-soft/45 p-4 text-xs leading-relaxed text-sumi sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p>
                <strong>2027 Outlook:</strong> {result.advice2027}
              </p>
              <p className="mt-1.5 text-cedar">
                <strong>Lucky Shared Ritual:</strong> {result.sharedLuckyActivity}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCompareAnother}
              className="inline-flex shrink-0 items-center justify-center rounded-lg border border-cedar/25 bg-washi-card px-3.5 py-2 text-xs font-semibold text-sumi transition hover:border-shu/50 hover:text-shu"
            >
              Compare Another Person
            </button>
          </div>
        </div>
      ) : (
        <div className="washi-panel rounded-2xl border-dashed border-cedar/30 p-7 text-center">
          <HeartHandshake className="mx-auto h-7 w-7 text-cedar/55" />
          <p className="mt-2 font-serif-jp text-base font-bold text-sumi">
            Ready to compare your 2027 synergy
          </p>
          <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-sumi-muted">
            Pick a second birthdate above and click{' '}
            <strong className="text-shu">Check 2027 Compatibility</strong> to view your Eto and
            Five-Element (Gogyō) synergy.
          </p>
        </div>
      )}
    </div>
  );
}
