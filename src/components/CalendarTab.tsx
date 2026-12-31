import { useMemo, useState } from 'react';
import { AlertCircle, Calendar, Crown, Star } from 'lucide-react';
import {
  CATEGORY_LEGEND,
  KAIUN_CALENDAR_2027,
  SUPER_LUCKY_DAYS_2027,
  type LuckyDayCategory,
} from '../engine';

const MONTHS = [
  { num: 0, label: 'All 2027' },
  { num: 1, label: 'Jan' },
  { num: 2, label: 'Feb' },
  { num: 3, label: 'Mar' },
  { num: 4, label: 'Apr' },
  { num: 5, label: 'May' },
  { num: 6, label: 'Jun' },
  { num: 7, label: 'Jul' },
  { num: 8, label: 'Aug' },
  { num: 9, label: 'Sep' },
  { num: 10, label: 'Oct' },
  { num: 11, label: 'Nov' },
  { num: 12, label: 'Dec' },
];

const MONTH_NAMES = [
  '',
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function CalendarTab() {
  const [category, setCategory] = useState<LuckyDayCategory | 'all'>('all');
  const [monthFilter, setMonthFilter] = useState<number>(0);

  const filtered = useMemo(() => {
    return KAIUN_CALENDAR_2027.filter((entry) => {
      if (category !== 'all' && !entry.categories.includes(category)) return false;
      if (monthFilter !== 0 && entry.month !== monthFilter) return false;
      return true;
    });
  }, [category, monthFilter]);

  return (
    <div className="space-y-5 animate-soft-fade-up">
      {/* 3 Hero Super Lucky Days */}
      <div className="washi-panel rounded-2xl p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <Crown className="h-5 w-5 text-kinpaku" />
          <div>
            <h3 className="font-serif-jp text-lg font-bold text-sumi">
              Three Super Lucky Days of 2027 <span className="text-shu">最強開運日</span>
            </h3>
            <p className="text-xs text-sumi-muted">
              Rare overlaps of <strong>Tenshanichi (天赦日)</strong> and{' '}
              <strong>Ichiryūmanbaibi (一粒万倍日)</strong>.
            </p>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {SUPER_LUCKY_DAYS_2027.map((day) => (
            <div
              key={day.date}
              className={`flex flex-col rounded-xl border p-4 ${
                day.isTopPick
                  ? 'border-shu bg-gradient-to-br from-shu-soft/85 via-kinpaku-soft/60 to-washi-card shadow-sm'
                  : 'border-kinpaku/35 bg-washi/80'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-serif-jp text-2xl font-extrabold text-sumi">
                    {MONTH_NAMES[day.month]} {day.day}
                  </span>
                  <span className="ml-1.5 text-xs font-semibold text-sumi-muted">
                    ({day.weekday})
                  </span>
                </div>
                {day.isTopPick && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-shu px-2.5 py-0.5 text-[10px] font-bold text-washi">
                    <Star className="h-3 w-3 fill-current" />
                    #1 PICK
                  </span>
                )}
              </div>

              <div className="mt-2 flex flex-wrap gap-1">
                {day.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-cedar/20 bg-washi-card px-2 py-0.5 text-[10px] font-bold text-cedar"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-sumi-muted">{day.bestFor}</p>

              {day.caveat && (
                <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-washi-deep/80 p-2 text-[10.5px] leading-snug text-cedar">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{day.caveat}</span>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="washi-panel space-y-3 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_LEGEND.map((item) => {
            const active = category === item.key;
            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(item.key)}
                title={item.description}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-shu bg-shu text-washi'
                    : 'border-cedar/20 bg-washi text-sumi-muted hover:border-shu/40 hover:text-sumi'
                }`}
              >
                {item.label} <span className="font-serif-jp opacity-85">{item.kanji}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-1.5 border-t border-cedar/10 pt-3">
          {MONTHS.map((m) => (
            <button
              key={m.num}
              type="button"
              aria-pressed={monthFilter === m.num}
              onClick={() => setMonthFilter(m.num)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                monthFilter === m.num
                  ? 'bg-indigo text-washi'
                  : 'bg-washi-deep/70 text-sumi-muted hover:bg-washi-deep hover:text-sumi'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* List of Matching Days */}
      <div className="grid gap-2.5 sm:grid-cols-2">
        {filtered.map((entry) => (
          <div
            key={entry.date}
            className={`washi-panel flex items-start gap-3.5 rounded-xl p-4 ${
              entry.categories.includes('super')
                ? 'border-shu/40 bg-shu-soft/25'
                : entry.categories.includes('tenshanichi')
                ? 'border-kinpaku/45'
                : ''
            }`}
          >
            <div className="flex h-13 w-14 shrink-0 flex-col items-center justify-center rounded-lg border border-cedar/20 bg-washi text-center">
              <span className="text-[10px] font-bold tracking-wider text-shu uppercase">
                {MONTH_NAMES[entry.month]}
              </span>
              <span className="font-serif-jp text-lg font-extrabold leading-tight text-sumi">
                {entry.day}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold text-sumi-faint">{entry.weekday}</span>
                {entry.isHoliday && (
                  <span className="rounded bg-indigo-soft px-1.5 py-0.5 text-[9.5px] font-bold text-indigo">
                    {entry.isHoliday}
                  </span>
                )}
                {entry.badges.map((b) => (
                  <span
                    key={b}
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      b === '最強開運日'
                        ? 'bg-shu text-washi'
                        : b === '天赦日'
                        ? 'bg-kinpaku-soft text-cedar'
                        : b === '己巳の日'
                        ? 'bg-pine-soft text-pine'
                        : 'bg-washi-deep text-sumi-muted'
                    }`}
                  >
                    {b}
                  </span>
                ))}
              </div>
              <h4 className="mt-1 text-sm font-bold text-sumi">{entry.title}</h4>
              <p className="mt-0.5 text-xs leading-relaxed text-sumi-muted">{entry.bestFor}</p>
              {entry.caveat && (
                <p className="mt-1 text-[10.5px] text-cedar">{entry.caveat}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="washi-panel flex flex-col items-center gap-2 rounded-2xl p-8 text-center text-sm text-sumi-muted">
          <Calendar className="h-6 w-6 text-sumi-faint" />
          <p>No lucky days match that exact month + category filter.</p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setMonthFilter(0);
            }}
            className="text-xs font-semibold text-shu hover:underline"
          >
            Reset filters
          </button>
        </div>
      )}

      <p className="text-center text-[11px] text-sumi-faint">
        Traditional Japanese almanac reminder: On Ichiryūmanbaibi (一粒万倍日), avoid borrowing money
        or delaying debts, as negative seeds can multiply too!
      </p>
    </div>
  );
}
