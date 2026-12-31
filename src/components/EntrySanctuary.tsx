import { useMemo, useState } from 'react';
import { Calendar, Compass, Flame, Info } from 'lucide-react';
import {
  isValidBirthDate,
  resolveRisshunYear,
  type BirthInput,
  type BloodTypeOption,
  type GenderOption,
} from '../engine';
import { ShrineDatePicker } from './ShrineDatePicker';

interface EntrySanctuaryProps {
  initialInput: BirthInput;
  onSubmit: (input: BirthInput) => void;
  hasExistingDraws: boolean;
  onOpenHistory: () => void;
}

const GENDER_OPTIONS: Array<{ value: GenderOption; label: string; sub: string }> = [
  { value: 'female', label: 'Female', sub: '19·33·37·61' },
  { value: 'male', label: 'Male', sub: '25·42·61' },
  { value: 'unspecified', label: 'Skip', sub: 'Optional' },
];

const BLOOD_OPTIONS: Array<{ value: BloodTypeOption; label: string }> = [
  { value: 'A', label: 'A' },
  { value: 'B', label: 'B' },
  { value: 'O', label: 'O' },
  { value: 'AB', label: 'AB' },
  { value: 'unspecified', label: 'Skip' },
];

const SAMPLE_PRESETS: Array<{ label: string; input: BirthInput }> = [
  {
    label: 'Jan 20, 2000 (Pre-Risshun)',
    input: { birthDate: '2000-01-20', gender: 'female', bloodType: 'O' },
  },
  {
    label: 'Aug 15, 1995 (卯/亥 Era)',
    input: { birthDate: '1995-08-15', gender: 'female', bloodType: 'A' },
  },
  {
    label: 'May 12, 1986 (Taiyaku 42)',
    input: { birthDate: '1986-05-12', gender: 'male', bloodType: 'B' },
  },
];

export function EntrySanctuary({
  initialInput,
  onSubmit,
  hasExistingDraws,
  onOpenHistory,
}: EntrySanctuaryProps) {
  const [birthDate, setBirthDate] = useState(initialInput.birthDate || '1999-05-14');
  const [gender, setGender] = useState<GenderOption>(initialInput.gender);
  const [bloodType, setBloodType] = useState<BloodTypeOption>(initialInput.bloodType);
  const [error, setError] = useState<string | null>(null);

  const risshunPreview = useMemo(() => {
    if (!isValidBirthDate(birthDate)) return null;
    return resolveRisshunYear(birthDate);
  }, [birthDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidBirthDate(birthDate)) {
      setError('Please enter a valid birthdate between 1900-01-01 and 2027-12-31.');
      return;
    }
    setError(null);
    onSubmit({ birthDate, gender, bloodType });
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Intro Hero */}
      <div className="mb-8 text-center animate-soft-fade-up">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-kinpaku/40 bg-kinpaku-soft/70 px-3.5 py-1 text-xs font-semibold tracking-wider text-cedar">
          <Flame className="h-3.5 w-3.5 text-shu" />
          <span>令和九年 · 2027 · 丁未 (Hinoto-Hitsuji)</span>
        </div>
        <h1 className="font-serif-jp text-3xl font-extrabold tracking-tight text-sumi sm:text-5xl">
          Draw Your 2027
          <span className="mt-1 block text-shu">New Year’s Omikuji</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-sumi-muted sm:text-base">
          An authentic Japanese <em>Hatsumōde</em> fortune ritual guided by{' '}
          <strong className="text-sumi">Nine Star Ki (九星気学)</strong>,{' '}
          <strong className="text-sumi">丁未 Eto</strong> affinity,{' '}
          <strong className="text-sumi">Yakudoshi (厄年)</strong>, and Japan’s 576-way New Year{' '}
          <strong className="text-sumi">最強運</strong> ranking, all computed privately in your
          browser.
        </p>

        {/* Key 2027 Almanac Badges */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cedar/15 bg-washi-card px-3 py-1 text-sumi-muted">
            <Compass className="h-3.5 w-3.5 text-shu" />
            <span>Center Star: 九紫火星</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cedar/15 bg-washi-card px-3 py-1 text-sumi-muted">
            <Compass className="h-3.5 w-3.5 text-pine" />
            <span>2027 Ehō: NNW 345° (北北西やや北)</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cedar/15 bg-washi-card px-3 py-1 text-sumi-muted">
            <Calendar className="h-3.5 w-3.5 text-kinpaku" />
            <span>Top Lucky Day: Dec 11, 2027</span>
          </span>
        </div>
      </div>

      {/* Entry Form Card */}
      <form onSubmit={handleSubmit} className="washi-panel rounded-2xl p-6 sm:p-8 animate-soft-fade-up">
        <div className="space-y-6">
          {/* Birthdate */}
          <div>
            <label
              id="birthdate-label"
              htmlFor="birthdate-input-year"
              className="mb-2 flex items-center justify-between text-sm font-semibold text-sumi"
            >
              <span>
                Birthdate <span className="font-serif-jp text-shu">生年月日</span>
              </span>
              <span className="text-xs font-normal text-sumi-faint">Required</span>
            </label>
            <ShrineDatePicker
              id="birthdate-input"
              labelId="birthdate-label"
              value={birthDate}
              error={Boolean(error)}
              onChange={(next) => {
                setBirthDate(next);
                if (error) setError(null);
              }}
            />
            {error && <p className="mt-2 text-xs font-medium text-shu">{error}</p>}

            {/* Live Risshun (立春) edge-case notice */}
            {risshunPreview?.showRisshunNotice && (
              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-kinpaku/45 bg-kinpaku-soft/60 p-3 text-xs leading-relaxed text-sumi">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-cedar" />
                <div>
                  <strong className="font-serif-jp text-cedar">立春 (Risshun) Cutoff Detected:</strong>{' '}
                  {risshunPreview.isBeforeRisshun ? (
                    <>
                      Because you were born before Feb {risshunPreview.risshunDay},{' '}
                      {risshunPreview.calendarYear}, Nine Star Ki authentically assigns your{' '}
                      <em>Honmeisei</em> using <strong>{risshunPreview.effectiveYear}</strong>, while
                      your Eto &amp; Yakudoshi note the Setsubun boundary.
                    </>
                  ) : (
                    <>
                      Your birthday falls right on Feb {risshunPreview.risshunDay},{' '}
                      {risshunPreview.calendarYear}, the start of spring (Risshun), so we use{' '}
                      <strong>{risshunPreview.effectiveYear}</strong> for your Nine Star Ki star.
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Gender & Blood Type Optional Grid */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <span className="mb-2 flex items-center justify-between text-sm font-semibold text-sumi">
                <span>
                  Gender <span className="font-serif-jp text-xs text-sumi-muted">厄年用</span>
                </span>
                <span className="text-[11px] font-normal text-sumi-faint">Optional · Yakudoshi</span>
              </span>
              <div className="grid grid-cols-3 gap-2">
                {GENDER_OPTIONS.map((opt) => {
                  const active = gender === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setGender(opt.value)}
                      className={`rounded-xl border px-2.5 py-2.5 text-center transition ${
                        active
                          ? 'border-shu bg-shu-soft/75 text-shu-dark shadow-sm'
                          : 'border-cedar/20 bg-washi text-sumi-muted hover:border-cedar/40 hover:text-sumi'
                      }`}
                    >
                      <div className="text-xs font-bold">{opt.label}</div>
                      <div className="mt-0.5 text-[10px] opacity-80">{opt.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="mb-2 flex items-center justify-between text-sm font-semibold text-sumi">
                <span>
                  Blood Type <span className="font-serif-jp text-xs text-sumi-muted">血液型</span>
                </span>
                <span className="text-[11px] font-normal text-sumi-faint">Optional · 576 Rank</span>
              </span>
              <div className="grid grid-cols-5 gap-1.5">
                {BLOOD_OPTIONS.map((opt) => {
                  const active = bloodType === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBloodType(opt.value)}
                      className={`rounded-xl border py-3 text-xs font-bold transition ${
                        active
                          ? 'border-indigo bg-indigo-soft text-indigo shadow-sm'
                          : 'border-cedar/20 bg-washi text-sumi-muted hover:border-cedar/40 hover:text-sumi'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Primary CTA */}
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-shu px-6 py-4 font-serif-jp text-lg font-bold tracking-wider text-washi shadow-md transition hover:bg-shu-dark active:scale-[0.99]"
          >
            <span>Enter Shrine &amp; Shake Omikuji</span>
            <span aria-hidden="true" className="text-xl">
              鳥居
            </span>
          </button>

          {/* Subtle quick presets & privacy footer */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-cedar/10 pt-4 text-xs text-sumi-faint sm:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
              <span className="mr-1 font-medium text-sumi-muted">Try example:</span>
              {SAMPLE_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setBirthDate(preset.input.birthDate);
                    setGender(preset.input.gender);
                    setBloodType(preset.input.bloodType);
                    setError(null);
                  }}
                  className="rounded-full border border-cedar/20 bg-washi px-2.5 py-1 text-[11px] font-medium text-sumi-muted transition hover:border-shu/40 hover:text-shu"
                >
                  {preset.label}
                </button>
              ))}
            </div>
            {hasExistingDraws && (
              <button
                type="button"
                onClick={onOpenHistory}
                className="shrink-0 font-semibold text-shu hover:underline"
              >
                View saved draws →
              </button>
            )}
          </div>
        </div>
      </form>

      <p className="mt-5 text-center text-[11px] text-sumi-faint">
        100% frontend · No accounts, no servers, no tracking. Your birthdate stays in your browser
        unless you choose to copy a share link.
      </p>
    </section>
  );
}
