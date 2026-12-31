import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Calendar, ChevronDown, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  daysInMonth,
  formatClampedIsoDate,
  MAX_BIRTH_YEAR,
  MIN_BIRTH_YEAR,
  parseSafeYmd,
} from '../engine';

const MONTHS = [
  { num: 1, short: 'Jan' },
  { num: 2, short: 'Feb' },
  { num: 3, short: 'Mar' },
  { num: 4, short: 'Apr' },
  { num: 5, short: 'May' },
  { num: 6, short: 'Jun' },
  { num: 7, short: 'Jul' },
  { num: 8, short: 'Aug' },
  { num: 9, short: 'Sep' },
  { num: 10, short: 'Oct' },
  { num: 11, short: 'Nov' },
  { num: 12, short: 'Dec' },
] as const;

const WEEKDAYS = [
  { short: 'Su', en: 'Sun', tone: 'text-shu' },
  { short: 'Mo', en: 'Mon', tone: 'text-sumi-muted' },
  { short: 'Tu', en: 'Tue', tone: 'text-sumi-muted' },
  { short: 'We', en: 'Wed', tone: 'text-sumi-muted' },
  { short: 'Th', en: 'Thu', tone: 'text-sumi-muted' },
  { short: 'Fr', en: 'Fri', tone: 'text-sumi-muted' },
  { short: 'Sa', en: 'Sat', tone: 'text-indigo' },
] as const;

const YEARS_DESC: number[] = Array.from(
  { length: MAX_BIRTH_YEAR - MIN_BIRTH_YEAR + 1 },
  (_, i) => MAX_BIRTH_YEAR - i
);

export interface ShrineDatePickerHandle {
  focus: () => void;
  scrollIntoView: (options?: ScrollIntoViewOptions) => void;
}

interface ShrineDatePickerProps {
  id: string;
  labelId?: string;
  value: string;
  onChange?: (nextIso: string) => void;
  readOnly?: boolean;
  compact?: boolean;
  error?: boolean;
}

export const ShrineDatePicker = forwardRef<ShrineDatePickerHandle, ShrineDatePickerProps>(
  function ShrineDatePicker(
    { id, labelId, value, onChange, readOnly = false, compact = false, error = false },
    ref
  ) {
    const parsed = useMemo(() => parseSafeYmd(value), [value]);
    const [open, setOpen] = useState(false);
    const [viewYear, setViewYear] = useState(parsed.year);
    const [viewMonth, setViewMonth] = useState(parsed.month);

    const containerRef = useRef<HTMLDivElement>(null);
    const yearSelectRef = useRef<HTMLSelectElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const selectedDayRef = useRef<HTMLButtonElement>(null);
    const popoverRef = useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => ({
      focus: () => {
        yearSelectRef.current?.focus({ preventScroll: true });
      },
      scrollIntoView: (options?: ScrollIntoViewOptions) => {
        containerRef.current?.scrollIntoView(options);
      },
    }));

    // Sync calendar view and move focus inside the dialog when opened
    useEffect(() => {
      if (!open) return;
      setViewYear(parsed.year);
      setViewMonth(parsed.month);
      const raf = window.requestAnimationFrame(() => {
        if (selectedDayRef.current) {
          selectedDayRef.current.focus({ preventScroll: true });
        } else {
          popoverRef.current?.focus({ preventScroll: true });
        }
      });
      return () => window.cancelAnimationFrame(raf);
    }, [open, parsed.year, parsed.month]);

    // Dismiss popover on outside pointerdown, focus leaving the picker, or Escape key
    useEffect(() => {
      if (!open) return;

      const handlePointerDown = (e: PointerEvent) => {
        if (!containerRef.current?.contains(e.target as Node)) {
          setOpen(false);
        }
      };

      const handleFocusOut = (e: FocusEvent) => {
        const nextTarget = e.relatedTarget as Node | null;
        if (nextTarget && !containerRef.current?.contains(nextTarget)) {
          setOpen(false);
        }
      };

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape' && containerRef.current?.contains(document.activeElement)) {
          setOpen(false);
          triggerRef.current?.focus();
        }
      };

      const node = containerRef.current;
      document.addEventListener('pointerdown', handlePointerDown);
      document.addEventListener('keydown', handleKeyDown);
      node?.addEventListener('focusout', handleFocusOut);
      return () => {
        document.removeEventListener('pointerdown', handlePointerDown);
        document.removeEventListener('keydown', handleKeyDown);
        node?.removeEventListener('focusout', handleFocusOut);
      };
    }, [open]);

    const maxDay = daysInMonth(parsed.year, parsed.month);
    const dayOptions = useMemo(
      () => Array.from({ length: maxDay }, (_, i) => i + 1),
      [maxDay]
    );
    const currentMonthMeta = MONTHS[parsed.month - 1];
    const viewMonthMeta = MONTHS[viewMonth - 1];

    const emitChange = (y: number, m: number, d: number) => {
      if (readOnly || !onChange) return;
      onChange(formatClampedIsoDate(y, m, d));
    };

    // Calendar popover grid calculations (UTC to avoid local TZ drift)
    const firstWeekday = new Date(Date.UTC(viewYear, viewMonth - 1, 1)).getUTCDay();
    const viewDaysCount = daysInMonth(viewYear, viewMonth);
    const canPrevMonth = !(viewYear === MIN_BIRTH_YEAR && viewMonth === 1);
    const canNextMonth = !(viewYear === MAX_BIRTH_YEAR && viewMonth === 12);

    const goPrevMonth = () => {
      if (!canPrevMonth) return;
      if (viewMonth === 1) {
        setViewYear((y) => y - 1);
        setViewMonth(12);
      } else {
        setViewMonth((m) => m - 1);
      }
    };

    const goNextMonth = () => {
      if (!canNextMonth) return;
      if (viewMonth === 12) {
        setViewYear((y) => y + 1);
        setViewMonth(1);
      } else {
        setViewMonth((m) => m + 1);
      }
    };

    if (readOnly) {
      return (
        <div
          ref={containerRef}
          id={id}
          role="group"
          aria-labelledby={labelId}
          className={`flex w-full min-w-0 items-center divide-x divide-cedar/15 rounded-xl border border-cedar/20 bg-washi-card/85 text-sumi ${
            compact ? 'h-[46px]' : 'h-[52px]'
          }`}
        >
          <div className="flex min-w-0 flex-[1.2] items-center justify-center px-2 whitespace-nowrap">
            <span className="font-serif-jp text-base font-bold tabular-nums">{parsed.year}</span>
          </div>
          <div className="flex min-w-0 flex-[1] items-center justify-center px-2 whitespace-nowrap">
            <span className="text-base font-semibold">{currentMonthMeta.short}</span>
          </div>
          <div className="flex min-w-0 flex-[0.85] items-center justify-center px-2 whitespace-nowrap">
            <span className="font-serif-jp text-base font-bold tabular-nums">
              {String(parsed.day).padStart(2, '0')}
            </span>
          </div>
        </div>
      );
    }

    return (
      <div ref={containerRef} className="relative w-full min-w-0">
        {/* Unified Washi Date Selector Bar: custom display layer over accessible native selects */}
        <div
          role="group"
          aria-labelledby={labelId}
          className={`flex w-full min-w-0 items-stretch divide-x divide-cedar/15 rounded-xl border bg-washi-card shadow-inner transition ${
            error ? 'border-shu' : 'border-cedar/25'
          } ${compact ? 'h-[46px]' : 'h-[52px]'}`}
        >
          {/* Year Segment */}
          <div className="relative flex min-w-0 flex-[1.22] items-center justify-center rounded-l-xl transition hover:bg-shu-soft/35 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-inset has-[:focus-visible]:ring-shu/45">
            <div className="pointer-events-none flex items-center whitespace-nowrap pr-3 text-sumi">
              <span className="font-serif-jp text-base font-bold tabular-nums">{parsed.year}</span>
            </div>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-1.5 h-3.5 w-3.5 text-cedar/75"
            />
            <select
              ref={yearSelectRef}
              id={`${id}-year`}
              aria-label="Birth year"
              value={parsed.year}
              onChange={(e) => emitChange(Number(e.target.value), parsed.month, parsed.day)}
              className="absolute inset-0 h-full w-full cursor-pointer text-base opacity-0"
            >
              {YEARS_DESC.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* Month Segment */}
          <div className="relative flex min-w-0 flex-[1.05] items-center justify-center transition hover:bg-shu-soft/35 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-inset has-[:focus-visible]:ring-shu/45">
            <div className="pointer-events-none flex items-center whitespace-nowrap pr-3 text-sumi">
              <span className="text-base font-semibold">{currentMonthMeta.short}</span>
            </div>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-1.5 h-3.5 w-3.5 text-cedar/75"
            />
            <select
              id={`${id}-month`}
              aria-label="Birth month"
              value={parsed.month}
              onChange={(e) => emitChange(parsed.year, Number(e.target.value), parsed.day)}
              className="absolute inset-0 h-full w-full cursor-pointer text-base opacity-0"
            >
              {MONTHS.map((m) => (
                <option key={m.num} value={m.num}>
                  {m.short}
                </option>
              ))}
            </select>
          </div>

          {/* Day Segment */}
          <div className="relative flex min-w-0 flex-[0.9] items-center justify-center transition hover:bg-shu-soft/35 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-inset has-[:focus-visible]:ring-shu/45">
            <div className="pointer-events-none flex items-center whitespace-nowrap pr-3 text-sumi">
              <span className="font-serif-jp text-base font-bold tabular-nums">
                {String(parsed.day).padStart(2, '0')}
              </span>
            </div>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-1.5 h-3.5 w-3.5 text-cedar/75"
            />
            <select
              id={`${id}-day`}
              aria-label="Birth day"
              value={parsed.day}
              onChange={(e) => emitChange(parsed.year, parsed.month, Number(e.target.value))}
              className="absolute inset-0 h-full w-full cursor-pointer text-base opacity-0"
            >
              {dayOptions.map((d) => (
                <option key={d} value={d}>
                  {String(d).padStart(2, '0')}
                </option>
              ))}
            </select>
          </div>

          {/* Shrine Calendar Popover Trigger */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-haspopup="dialog"
            aria-label={open ? 'Close calendar picker' : 'Open calendar picker'}
            title="Open shrine calendar picker"
            className={`flex shrink-0 items-center justify-center rounded-r-xl transition focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-shu/45 ${
              compact ? 'w-10' : 'w-11'
            } ${
              open
                ? 'bg-shu text-washi'
                : 'bg-washi-deep/45 text-cedar hover:bg-shu-soft/70 hover:text-shu'
            }`}
          >
            <Calendar className={compact ? 'h-4 w-4' : 'h-[18px] w-[18px]'} />
          </button>
        </div>

        {/* Custom Solid Opaque Washi Calendar Popover (no fade opacity bleed-through) */}
        {open && (
          <div
            ref={popoverRef}
            tabIndex={-1}
            role="dialog"
            aria-label="Choose birthdate from calendar"
            style={{ backgroundColor: '#fcfaf4' }}
            className="absolute right-0 left-0 z-50 mt-2 rounded-2xl border border-cedar/30 bg-[#fcfaf4] p-3.5 shadow-[0_22px_48px_-12px_rgba(30,27,24,0.34)] focus:outline-none sm:left-auto sm:w-[320px] sm:p-4"
          >
            {/* Popover Header */}
            <div className="mb-3 flex items-center justify-between gap-1.5">
              <button
                type="button"
                onClick={goPrevMonth}
                disabled={!canPrevMonth}
                aria-label="Previous month"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cedar/20 bg-washi text-sumi transition hover:border-shu/50 hover:text-shu focus:outline-none focus-visible:ring-2 focus-visible:ring-shu/40 disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex min-w-0 items-center gap-1.5">
                {/* Styled month overlay select */}
                <div className="relative flex items-center rounded-lg border border-cedar/20 bg-washi px-2 py-1 hover:border-shu/40 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-shu/40">
                  <span className="pointer-events-none flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-sumi">
                    {viewMonthMeta.short}
                    <ChevronDown className="h-3 w-3 text-cedar/75" />
                  </span>
                  <select
                    aria-label="Calendar month"
                    value={viewMonth}
                    onChange={(e) => setViewMonth(Number(e.target.value))}
                    className="absolute inset-0 h-full w-full cursor-pointer text-base opacity-0"
                  >
                    {MONTHS.map((m) => (
                      <option key={m.num} value={m.num}>
                        {m.short}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Styled year overlay select */}
                <div className="relative flex items-center rounded-lg border border-cedar/20 bg-washi px-2 py-1 hover:border-shu/40 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-shu/40">
                  <span className="pointer-events-none flex items-center gap-1 whitespace-nowrap font-serif-jp text-sm font-bold text-sumi tabular-nums">
                    {viewYear}
                    <ChevronDown className="h-3 w-3 text-cedar/75" />
                  </span>
                  <select
                    aria-label="Calendar year"
                    value={viewYear}
                    onChange={(e) => setViewYear(Number(e.target.value))}
                    className="absolute inset-0 h-full w-full cursor-pointer text-base opacity-0"
                  >
                    {YEARS_DESC.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={goNextMonth}
                  disabled={!canNextMonth}
                  aria-label="Next month"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cedar/20 bg-washi text-sumi transition hover:border-shu/50 hover:text-shu focus:outline-none focus-visible:ring-2 focus-visible:ring-shu/40 disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    triggerRef.current?.focus();
                  }}
                  aria-label="Close calendar"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sumi-faint transition hover:bg-washi-deep hover:text-sumi focus:outline-none focus-visible:ring-2 focus-visible:ring-shu/40"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Weekday Header */}
            <div className="mb-1.5 grid grid-cols-7 text-center">
              {WEEKDAYS.map((wd) => (
                <div
                  key={wd.en}
                  title={wd.en}
                  className={`text-xs font-bold tracking-wide ${wd.tone}`}
                >
                  {wd.short}
                </div>
              ))}
            </div>

            {/* Day Grid */}
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstWeekday }, (_, i) => (
                <div key={`pad-${i}`} aria-hidden="true" />
              ))}
              {Array.from({ length: viewDaysCount }, (_, idx) => {
                const dayNum = idx + 1;
                const isSelected =
                  viewYear === parsed.year &&
                  viewMonth === parsed.month &&
                  dayNum === parsed.day;
                const dow = (firstWeekday + idx) % 7;

                return (
                  <button
                    key={dayNum}
                    ref={isSelected ? selectedDayRef : undefined}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      emitChange(viewYear, viewMonth, dayNum);
                      setOpen(false);
                      triggerRef.current?.focus();
                    }}
                    className={`flex h-9 w-full items-center justify-center rounded-lg font-serif-jp text-sm tabular-nums transition focus:outline-none focus-visible:ring-2 focus-visible:ring-shu/40 ${
                      isSelected
                        ? 'bg-shu font-bold text-washi shadow-sm ring-1 ring-shu-dark/30'
                        : dow === 0
                        ? 'text-shu hover:bg-shu-soft/75'
                        : dow === 6
                        ? 'text-indigo hover:bg-indigo-soft/80'
                        : 'text-sumi hover:bg-shu-soft/60 hover:text-shu'
                    }`}
                  >
                    {dayNum}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-cedar/15 pt-2.5 text-[11px] text-sumi-muted">
              <span className="font-serif-jp font-semibold">
                {currentMonthMeta.short} {parsed.day}, {parsed.year}
              </span>
              <span className="text-sumi-faint">1900 to 2027</span>
            </div>
          </div>
        )}
      </div>
    );
  }
);
