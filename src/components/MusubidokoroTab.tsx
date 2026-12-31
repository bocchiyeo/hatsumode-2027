import { Ribbon, Trash2 } from 'lucide-react';
import type { StoredDraw } from '../engine';

interface MusubidokoroTabProps {
  draws: StoredDraw[];
  activeDrawId: string | null;
  onSelectDraw: (draw: StoredDraw) => void;
  onToggleTie: (id: string) => void;
  onClearHistory: () => void;
}

export function MusubidokoroTab({
  draws,
  activeDrawId,
  onSelectDraw,
  onToggleTie,
  onClearHistory,
}: MusubidokoroTabProps) {
  const tiedDraws = draws.filter((d) => d.tied);

  return (
    <div className="space-y-5 animate-soft-fade-up">
      {/* Illustrated Wooden Shrine Tying Rack */}
      <div className="washi-panel rounded-2xl p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-serif-jp text-lg font-bold text-sumi">
              Musubidokoro Tying Rack <span className="text-shu">結び所</span>
            </h3>
            <p className="text-xs text-sumi-muted">
              Tie cautious slips (凶 / 大凶) or heartfelt wishes here so the shrine wind carries
              them gently away.
            </p>
          </div>
          <span className="rounded-full bg-washi-deep px-3 py-1 text-xs font-semibold text-sumi">
            {tiedDraws.length} tied {tiedDraws.length === 1 ? 'slip' : 'slips'}
          </span>
        </div>

        {/* Wooden Posts & Hanging Wire */}
        <div className="relative overflow-hidden rounded-xl border border-cedar/20 bg-gradient-to-b from-[#EDE6D4] via-[#F5EFE2] to-[#E6DCC6] px-4 pb-6 pt-8">
          {/* Wooden Crossbeam */}
          <div className="relative mx-auto max-w-2xl">
            <div className="h-3 rounded-full bg-gradient-to-b from-[#8E6137] to-[#5D3C1E] shadow-sm" />
            <div className="mt-8 h-1 rounded-full bg-cedar-dark/65" />

            {/* Side vertical posts */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 bottom-[-24px] left-1 w-3.5 rounded-t bg-gradient-to-r from-[#5A391C] via-[#84572F] to-[#4F3116]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 right-1 bottom-[-24px] w-3.5 rounded-t bg-gradient-to-r from-[#5A391C] via-[#84572F] to-[#4F3116]"
            />

            {/* Tied Swaying Paper Strips (horizontal scroll wire keeps every strip visibly hung) */}
            {tiedDraws.length === 0 ? (
              <div className="flex min-h-[120px] flex-col items-center justify-center px-6 py-6 text-center text-xs text-sumi-muted">
                <Ribbon className="mb-2 h-6 w-6 text-cedar/40" />
                <p>No slips tied yet. Click “Tie to Shrine Rack (結ぶ)” on any omikuji slip.</p>
              </div>
            ) : (
              <div className="-mt-9 flex min-h-[148px] items-start justify-start gap-3 overflow-x-auto px-6 pb-2 sm:justify-center">
                {tiedDraws.map((draw, idx) => (
                  <button
                    key={draw.id}
                    type="button"
                    onClick={() => onSelectDraw(draw)}
                    title={`Stick #${draw.slip.stickNumber} (${draw.slip.tierMeta.romaji}). Click to view.`}
                    className="animate-strip-sway group flex shrink-0 flex-col items-center rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-shu/50"
                    style={{ animationDelay: `${(idx % 5) * 0.65}s` }}
                  >
                    {/* Knotted top */}
                    <span className="h-3.5 w-6 rounded-sm border border-cedar/30 bg-[#FDFBF5] shadow-xs group-hover:border-shu" />
                    {/* Vertical hanging slip */}
                    <span
                      className={`tategaki flex h-24 w-7 items-center justify-center rounded-b-[2px] border border-cedar/25 bg-[#FDFBF5] font-serif-jp text-[11px] font-bold shadow-sm transition group-hover:-translate-y-0.5 group-hover:border-shu ${
                        draw.slip.tierMeta.isUnlucky ? 'text-sumi-muted' : 'text-shu'
                      }`}
                    >
                      {draw.slip.tierMeta.kanji}
                    </span>
                    <span className="mt-1 text-[9px] font-semibold text-sumi-faint">
                      #{draw.slip.stickNumber}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Local Draw History */}
      <div className="washi-panel rounded-2xl p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <h3 className="font-serif-jp text-lg font-bold text-sumi">
              Saved 2027 Draws <span className="text-sm font-normal text-sumi-muted">({draws.length})</span>
            </h3>
            <p className="text-xs text-sumi-muted">Stored privately in your browser’s localStorage.</p>
          </div>
          {draws.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex items-center gap-1 rounded-lg border border-cedar/20 bg-washi px-2.5 py-1.5 text-[11px] font-semibold text-sumi-muted hover:border-shu/50 hover:text-shu"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>

        {draws.length === 0 ? (
          <p className="py-6 text-center text-xs text-sumi-muted">Your drawn slips will appear here.</p>
        ) : (
          <div className="space-y-2">
            {draws.map((draw) => {
              const isActive = draw.id === activeDrawId;
              return (
                <div
                  key={draw.id}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 transition ${
                    isActive
                      ? 'border-shu/50 bg-shu-soft/45'
                      : 'border-cedar/15 bg-washi/65 hover:border-cedar/35'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectDraw(draw)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg font-serif-jp text-base font-extrabold"
                      style={{
                        backgroundColor: draw.slip.tierMeta.badgeBgHex,
                        color: draw.slip.tierMeta.accentHex,
                      }}
                    >
                      {draw.slip.tierMeta.kanji}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-sm font-bold text-sumi">
                          {draw.slip.tierMeta.romaji} · Stick #{draw.slip.stickNumber}
                        </span>
                        {draw.slip.isOfficial && (
                          <span className="rounded bg-shu px-1.5 py-0.5 text-[9px] font-bold text-washi">
                            初詣 OFFICIAL
                          </span>
                        )}
                        {draw.tied && (
                          <span className="rounded bg-pine-soft px-1.5 py-0.5 text-[9px] font-bold text-pine">
                            TIED
                          </span>
                        )}
                      </div>
                      <p className="truncate text-[11px] text-sumi-muted">
                        Birthdate {draw.input.birthDate} ·{' '}
                        {new Date(draw.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleTie(draw.id)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                      draw.tied
                        ? 'border-pine bg-pine-soft text-pine hover:bg-pine hover:text-washi'
                        : 'border-cedar/25 bg-washi-card text-sumi-muted hover:border-shu/50 hover:text-shu'
                    }`}
                  >
                    {draw.tied ? 'Untie' : 'Tie'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
