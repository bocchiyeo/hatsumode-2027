import { useState } from 'react';
import { Compass } from 'lucide-react';
import type { Full2027Profile, PalaceCell } from '../engine';

interface CompassTabProps {
  profile: Full2027Profile;
}

export function CompassTab({ profile }: CompassTabProps) {
  const { nineStar, eho2027 } = profile;
  const [selectedDir, setSelectedDir] = useState<PalaceCell['direction']>(
    nineStar.kippoiDirections[0]?.direction ?? 'CENTER'
  );

  const selectedCell =
    nineStar.palaceBoard.find((c) => c.direction === selectedDir) ?? nineStar.palaceBoard[4];

  const getCellStyle = (cell: PalaceCell, isSelected: boolean) => {
    const ring = isSelected ? 'ring-2 ring-sumi ring-offset-2 ring-offset-washi-card' : '';
    if (cell.status === 'kippoi') {
      return `border-pine/45 bg-pine-soft/75 text-sumi hover:border-pine ${ring}`;
    }
    if (cell.status === 'unlucky') {
      return `border-shu/40 bg-shu-soft/70 text-sumi hover:border-shu ${ring}`;
    }
    if (cell.status === 'center') {
      return `border-kinpaku/60 bg-kinpaku-soft/80 text-sumi hover:border-kinpaku ${ring}`;
    }
    return `border-cedar/20 bg-washi/80 text-sumi hover:border-cedar/45 ${ring}`;
  };

  return (
    <div className="space-y-5 animate-soft-fade-up">
      <div className="grid gap-5 lg:grid-cols-[1.25fr_0.95fr]">
        {/* South-up Lo Shu 9-Palace Kigaku-ban */}
        <div className="washi-panel rounded-2xl p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-serif-jp text-lg font-bold text-sumi">
                2027 Nine-Palace Board <span className="text-shu">方位盤</span>
              </h3>
              <p className="text-xs text-sumi-muted">
                Traditional <strong>South-up</strong> orientation for{' '}
                <strong>{nineStar.kanji}</strong>. Tap any palace for details.
              </p>
            </div>
            <span className="rounded-full bg-washi-deep px-2.5 py-1 text-[10px] font-semibold tracking-wider text-cedar uppercase">
              South ↑ · North ↓
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
            {nineStar.palaceBoard.map((cell) => {
              const isSelected = cell.direction === selectedCell.direction;
              return (
                <button
                  key={cell.direction}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedDir(cell.direction)}
                  className={`relative flex min-h-[104px] flex-col items-center justify-between rounded-xl border p-2.5 text-center transition sm:min-h-[118px] sm:p-3 ${getCellStyle(
                    cell,
                    isSelected
                  )}`}
                >
                  <div className="flex w-full items-center justify-between text-[10px] font-bold">
                    <span className="text-sumi-muted">{cell.direction === 'CENTER' ? '中' : cell.direction}</span>
                    <span className="font-serif-jp text-sumi-faint">{cell.labelKanji}</span>
                  </div>

                  <div className="my-1">
                    <div className="font-serif-jp text-sm font-bold text-sumi sm:text-base">
                      {cell.starKanji}
                    </div>
                    <div className="text-[10px] text-sumi-muted">{cell.palaceKanji}</div>
                  </div>

                  <div className="flex flex-wrap justify-center gap-1">
                    {cell.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold leading-none ${
                          cell.status === 'kippoi'
                            ? 'bg-pine text-washi'
                            : cell.status === 'unlucky'
                            ? 'bg-shu text-washi'
                            : cell.status === 'center'
                            ? 'bg-kinpaku text-washi'
                            : 'bg-washi-deep text-sumi-muted'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-sumi-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-sm bg-pine" />
              Lucky (吉方位 Kippōi)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-sm bg-shu" />
              Avoid Major Moves (凶方位)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-sm bg-kinpaku" />
              2027 Center (中宮)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-sm border border-cedar/30 bg-washi" />
              Neutral (平)
            </span>
          </div>
        </div>

        {/* Selected Palace Inspector + 2027 Ehō Compass Dial */}
        <div className="space-y-5">
          {/* Inspector */}
          <div className="washi-panel rounded-2xl p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-sumi-faint uppercase">
                  Selected Sector
                </p>
                <h4 className="mt-0.5 font-serif-jp text-xl font-bold text-sumi">
                  {selectedCell.labelEn} · {selectedCell.labelKanji}
                </h4>
                <p className="text-xs text-sumi-muted">
                  {selectedCell.palaceKanji} ({selectedCell.palaceRomaji}) · Star:{' '}
                  <strong className="text-sumi">{selectedCell.starKanji}</strong> (
                  {selectedCell.elementKanji})
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                  selectedCell.status === 'kippoi'
                    ? 'bg-pine-soft text-pine'
                    : selectedCell.status === 'unlucky'
                    ? 'bg-shu-soft text-shu'
                    : selectedCell.status === 'center'
                    ? 'bg-kinpaku-soft text-cedar'
                    : 'bg-washi-deep text-sumi-muted'
                }`}
              >
                {selectedCell.status === 'kippoi'
                  ? '吉方位'
                  : selectedCell.status === 'unlucky'
                  ? '凶方位'
                  : selectedCell.status === 'center'
                  ? '中宮'
                  : '平'}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-sumi-muted">{selectedCell.reason}</p>

            {selectedCell.universalUnlucky.length > 0 && (
              <div className="mt-3 rounded-lg bg-shu-soft/55 px-3 py-2 text-[11px] text-sumi">
                <strong>Universal 2027 Affliction:</strong>{' '}
                {selectedCell.universalUnlucky.join(', ')}
              </div>
            )}
            {selectedCell.personalUnlucky.length > 0 && (
              <div className="mt-2 rounded-lg bg-shu-soft/55 px-3 py-2 text-[11px] text-sumi">
                <strong>Personal 2027 Affliction:</strong>{' '}
                {selectedCell.personalUnlucky.join(', ')}
              </div>
            )}
          </div>

          {/* 2027 Ehō (345° NNW) Dial */}
          <div className="washi-panel flex items-center gap-4 rounded-2xl p-5">
            <svg
              viewBox="0 0 120 120"
              role="img"
              aria-label="Compass dial pointing to 2027 Ehō direction NNW 345 degrees"
              className="h-28 w-28 shrink-0"
            >
              <circle cx="60" cy="60" r="54" fill="#FAF5E9" stroke="#B88B32" strokeWidth="2" />
              <circle
                cx="60"
                cy="60"
                r="45"
                fill="none"
                stroke="rgba(122,82,48,0.22)"
                strokeDasharray="3 3"
              />
              {/* Standard North-up mini dial for real-world compass use */}
              <text x="60" y="19" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5C5349">
                N
              </text>
              <text x="60" y="108" textAnchor="middle" fontSize="10" fontWeight="700" fill="#8B8175">
                S
              </text>
              <text x="104" y="63" textAnchor="middle" fontSize="10" fontWeight="700" fill="#8B8175">
                E
              </text>
              <text x="16" y="63" textAnchor="middle" fontSize="10" fontWeight="700" fill="#8B8175">
                W
              </text>
              {/* Ehō needle rotated to 345° (-15° from N) */}
              <g transform="rotate(345 60 60)">
                <polygon points="60,20 67,60 60,54 53,60" fill="#C83E2B" />
                <polygon points="60,92 65,60 60,66 55,60" fill="#8B8175" opacity="0.55" />
              </g>
              <circle cx="60" cy="60" r="4.5" fill="#1E1B18" />
            </svg>
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-pine uppercase">
                <Compass className="h-3.5 w-3.5" />
                <span>2027 Ehō · Standard Compass</span>
              </div>
              <h4 className="mt-1 font-serif-jp text-lg font-bold text-sumi">
                {eho2027.kanji}{' '}
                <span className="font-sans text-xs font-semibold text-shu">
                  ({eho2027.angleDeg}°)
                </span>
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-sumi-muted">{eho2027.note}</p>
            </div>
          </div>

          {/* Quick summary of user's Kippōi */}
          <div className="rounded-xl border border-pine/25 bg-pine-soft/45 px-4 py-3 text-xs text-sumi">
            <strong className="font-serif-jp text-pine">Your 2027 Kippōi (吉方位): </strong>
            {nineStar.kippoiDirections.length > 0
              ? nineStar.kippoiDirections
                  .map((d) => `${d.labelEn} (${d.labelKanji})`)
                  .join(' · ')
              : 'Focus locally this year while honoring 345° Ehō.'}
          </div>
        </div>
      </div>
    </div>
  );
}
