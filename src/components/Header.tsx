import { Ribbon, RotateCcw, Volume2, VolumeX } from 'lucide-react';

interface HeaderProps {
  muted: boolean;
  onToggleMute: () => void;
  showReset: boolean;
  onReset: () => void;
  tiedCount: number;
  canOpenRack: boolean;
  onOpenRack: () => void;
}

export function Header({
  muted,
  onToggleMute,
  showReset,
  onReset,
  tiedCount,
  canOpenRack,
  onOpenRack,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-cedar/15 bg-washi/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={onReset}
          className="group flex min-w-0 items-center gap-2 rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-shu/40 sm:gap-3"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-shu text-washi shadow-sm transition-transform group-hover:scale-105"
          >
            <svg viewBox="0 0 64 64" className="h-6 w-6 fill-current">
              <path d="M8 17h48v6H8zm6 10h36v4.5H14zm8 4.5h5.5V54H22zm14.5 0H42V54h-5.5z" />
            </svg>
          </span>
          <div className="min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="whitespace-nowrap font-serif-jp text-base font-bold text-sumi sm:text-xl sm:tracking-wide">
                <span className="hidden sm:inline">令和九年 </span>初詣籤
              </span>
              <span className="hidden shrink-0 rounded-full bg-kinpaku-soft px-2 py-0.5 text-[11px] font-semibold tracking-wider text-cedar sm:inline-block">
                2027 · 丁未
              </span>
            </div>
            <p className="hidden text-[11px] font-medium tracking-wide text-sumi-muted sm:block">
              Hatsumōde Kuji &amp; Japanese Fortune Almanac
            </p>
          </div>
        </button>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {canOpenRack && (
            <button
              type="button"
              onClick={onOpenRack}
              title="Open Musubidokoro tying rack"
              aria-label={
                tiedCount > 0
                  ? `Open Musubidokoro tying rack (${tiedCount} tied)`
                  : 'Open Musubidokoro tying rack'
              }
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-cedar/20 bg-washi-card px-2.5 text-xs font-semibold text-sumi transition hover:border-shu/50 hover:text-shu focus:outline-none focus-visible:ring-2 focus-visible:ring-shu/40 sm:px-3"
            >
              <Ribbon className="h-3.5 w-3.5 text-shu" />
              <span className="font-serif-jp">
                <span className="hidden min-[420px]:inline">結び所</span>
                <span className="min-[420px]:hidden">結び</span>
              </span>
              {tiedCount > 0 && (
                <span className="rounded-full bg-pine-soft px-1.5 py-0.5 text-[10px] font-bold leading-none text-pine">
                  {tiedCount}
                </span>
              )}
            </button>
          )}
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute shrine sounds' : 'Mute shrine sounds'}
            title={muted ? 'Unmute shrine sounds' : 'Mute shrine sounds'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cedar/20 bg-washi-card text-sumi-muted transition hover:border-shu/40 hover:text-shu focus:outline-none focus-visible:ring-2 focus-visible:ring-shu/40"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          {showReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-cedar/20 bg-washi-card px-2.5 text-xs font-semibold text-sumi transition hover:border-shu/50 hover:text-shu focus:outline-none focus-visible:ring-2 focus-visible:ring-shu/40 sm:px-3"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Change Date</span>
              <span className="sm:hidden">Date</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
