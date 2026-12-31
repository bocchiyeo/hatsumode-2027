import { useEffect, useRef, useState } from 'react';
import { TIER_ORDER, type Full2027Profile, type OmikujiSlip } from '../engine';
import { playShakeTick, playStickDraw, playSuzuChime } from '../utils/shrineAudio';

function KujiBoxIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* Flat tilted bamboo stick emerging from the top opening (no arrowhead) */}
      <line x1="12" y1="8.2" x2="14.6" y2="2.6" strokeWidth="2.1" />
      {/* Hexagonal top cap */}
      <polygon points="5.5,8.5 9,6.8 15,6.8 18.5,8.5 15,10.2 9,10.2" />
      {/* Three visible vertical wooden faces matching the omikuji-bako */}
      <path d="M5.5 8.5v10.7L9 21h6l3.5-1.8V8.5" />
      <line x1="9" y1="10.2" x2="9" y2="21" />
      <line x1="15" y1="10.2" x2="15" y2="21" />
    </svg>
  );
}

interface OmikujiShakerProps {
  profile: Full2027Profile;
  isOfficialNext: boolean;
  onDrawComplete: (slip: OmikujiSlip) => void;
  generateSlip: () => OmikujiSlip;
  onCancel?: () => void;
}

const MAX_SHAKES = 3;

export function OmikujiShaker({
  profile,
  isOfficialNext,
  onDrawComplete,
  generateSlip,
  onCancel,
}: OmikujiShakerProps) {
  const [phase, setPhase] = useState<'idle' | 'shaking' | 'emerging'>('idle');
  const [shakeCount, setShakeCount] = useState(0);
  const [drawnSlip, setDrawnSlip] = useState<OmikujiSlip | null>(null);
  const shakeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (shakeTimerRef.current !== null) {
        window.clearTimeout(shakeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (phase !== 'emerging' || !drawnSlip) return;
    const timer = window.setTimeout(() => {
      playSuzuChime();
      onDrawComplete(drawnSlip);
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [phase, drawnSlip, onDrawComplete]);

  const triggerShake = () => {
    if (phase !== 'idle') return;
    playShakeTick();
    setPhase('shaking');
    const nextCount = shakeCount + 1;
    setShakeCount(nextCount);

    shakeTimerRef.current = window.setTimeout(() => {
      shakeTimerRef.current = null;
      if (nextCount >= MAX_SHAKES) {
        const slip = generateSlip();
        setDrawnSlip(slip);
        playStickDraw();
        setPhase('emerging');
      } else {
        setPhase('idle');
      }
    }, 560);
  };

  const totalWeight = TIER_ORDER.reduce((sum, t) => sum + profile.weightBreakdown[t], 0);
  const daikichiPct = ((profile.weightBreakdown.daikichi / totalWeight) * 100).toFixed(1);

  const quickDraw = () => {
    if (phase !== 'idle') return;
    const slip = generateSlip();
    setDrawnSlip(slip);
    playStickDraw();
    setPhase('emerging');
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-8 text-center sm:py-12">
      <div className="mb-6 animate-soft-fade-up">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cedar/20 bg-washi-card px-3.5 py-1 text-xs font-semibold text-sumi-muted">
          <span className="font-serif-jp text-shu">{profile.nineStar.kanji}</span>
          <span>·</span>
          <span>
            {profile.eto.fullKanji} {profile.eto.animalEn}
          </span>
          {profile.saikyoRank && (
            <>
              <span>·</span>
              <span>#{profile.saikyoRank.rank}/576</span>
            </>
          )}
        </div>
        <h2 className="font-serif-jp text-3xl font-bold text-sumi sm:text-4xl">
          {isOfficialNext ? 'Your 2027 Hatsumōde Draw' : 'Draw Another Omikuji'}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-sumi-muted">
          {phase === 'emerging'
            ? `Stick #${drawnSlip?.stickNumber} has emerged! Unfolding your slip…`
            : 'Make a quiet wish for 2027 and tap the wooden omikuji box three times to draw your numbered bamboo stick.'}
        </p>
      </div>

      {/* Interactive Wooden Shaker Stage */}
      <div className="relative mx-auto flex h-[340px] w-full max-w-sm flex-col items-center justify-end pb-4">
        {/* Soft aura behind shaker */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 h-56 w-56 rounded-full bg-kinpaku/15 blur-3xl"
        />

        {/* Emerging Bamboo Stick */}
        {phase === 'emerging' && drawnSlip && (
          <div
            className="animate-stick-emerge absolute bottom-[190px] left-1/2 z-10 flex h-44 w-11 -translate-x-1/2 flex-col items-center justify-between rounded-t-md border-2 border-cedar-dark bg-gradient-to-b from-[#F5E0AC] via-[#E8CB86] to-[#C8A15A] py-3 shadow-lg"
            aria-live="polite"
          >
            <div className="h-3 w-full bg-shu" />
            <div className="tategaki font-serif-jp text-sm font-bold tracking-widest text-sumi">
              第{drawnSlip.stickNumber}番
            </div>
            <div className="text-[9px] font-bold text-cedar-dark">2027</div>
          </div>
        )}

        {/* Hexagonal Wooden Omikuji-bako SVG */}
        <button
          type="button"
          onClick={triggerShake}
          disabled={phase !== 'idle'}
          aria-label="Shake the wooden omikuji box"
          className={`relative z-20 cursor-pointer select-none rounded-3xl p-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-shu/30 disabled:cursor-default ${
            phase === 'shaking' ? 'animate-omikuji-shake' : 'transition-transform hover:scale-[1.03] active:scale-[0.98]'
          }`}
        >
          <svg
            viewBox="0 0 220 270"
            className="h-64 w-52 drop-shadow-[0_18px_22px_rgba(30,27,24,0.28)]"
          >
            <defs>
              <linearGradient id="woodMain" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9C6D3F" />
                <stop offset="30%" stopColor="#C89660" />
                <stop offset="68%" stopColor="#B8824B" />
                <stop offset="100%" stopColor="#7C5129" />
              </linearGradient>
              <linearGradient id="woodLeft" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6D4622" />
                <stop offset="100%" stopColor="#8E5F35" />
              </linearGradient>
              <linearGradient id="woodRight" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#8E5F35" />
                <stop offset="100%" stopColor="#5D3A1B" />
              </linearGradient>
              <linearGradient id="woodTop" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D7A773" />
                <stop offset="100%" stopColor="#9C6D3F" />
              </linearGradient>
            </defs>

            {/* Hexagonal Body Faces */}
            <polygon points="34,54 74,40 74,232 34,218" fill="url(#woodLeft)" stroke="#4A2E14" strokeWidth="2" />
            <polygon points="74,40 146,40 146,232 74,232" fill="url(#woodMain)" stroke="#4A2E14" strokeWidth="2" />
            <polygon points="146,40 186,54 186,218 146,232" fill="url(#woodRight)" stroke="#4A2E14" strokeWidth="2" />

            {/* Decorative Gold Brass Bands */}
            <rect x="74" y="64" width="72" height="7" fill="#C9A043" opacity="0.85" />
            <rect x="74" y="200" width="72" height="7" fill="#C9A043" opacity="0.85" />
            <polygon points="34,76 74,64 74,71 34,83" fill="#B18832" opacity="0.8" />
            <polygon points="146,64 186,76 186,83 146,71" fill="#9E7628" opacity="0.8" />
            <polygon points="34,207 74,200 74,207 34,214" fill="#B18832" opacity="0.8" />
            <polygon points="146,200 186,207 186,214 146,207" fill="#9E7628" opacity="0.8" />

            {/* Top Cap */}
            <polygon points="34,54 74,40 146,40 186,54 146,64 74,64" fill="url(#woodTop)" stroke="#4A2E14" strokeWidth="2" />
            {/* Stick hole */}
            <ellipse cx="110" cy="51" rx="11" ry="4.5" fill="#2A190B" />

            {/* Front Paper Label */}
            <rect x="87" y="84" width="46" height="106" rx="3" fill="#FAF4E6" stroke="#C83E2B" strokeWidth="1.8" />
            <rect x="90" y="87" width="40" height="100" rx="2" fill="none" stroke="rgba(200,62,43,0.35)" strokeWidth="1" />
            <text
              x="110"
              y="112"
              textAnchor="middle"
              fill="#1E1B18"
              fontSize="24"
              fontWeight="700"
              style={{ fontFamily: '"Shippori Mincho", serif' }}
            >
              御
            </text>
            <text
              x="110"
              y="144"
              textAnchor="middle"
              fill="#C83E2B"
              fontSize="26"
              fontWeight="800"
              style={{ fontFamily: '"Shippori Mincho", serif' }}
            >
              神
            </text>
            <text
              x="110"
              y="175"
              textAnchor="middle"
              fill="#1E1B18"
              fontSize="24"
              fontWeight="700"
              style={{ fontFamily: '"Shippori Mincho", serif' }}
            >
              籤
            </text>

            {/* Bottom Rim */}
            <polygon points="34,218 74,232 146,232 186,218 146,246 74,246" fill="#4A2E14" />
          </svg>
        </button>

        {/* Shake progress dots */}
        <div className="mt-3 flex items-center gap-2">
          {[0, 1, 2].map((idx) => (
            <span
              key={idx}
              className={`h-2.5 w-8 rounded-full transition-all duration-300 ${
                idx < shakeCount || phase === 'emerging'
                  ? 'bg-shu'
                  : 'bg-cedar/20'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={triggerShake}
          disabled={phase !== 'idle'}
          className="inline-flex items-center gap-2 rounded-xl bg-shu px-6 py-3 font-serif-jp text-base font-bold text-washi shadow-md transition hover:bg-shu-dark disabled:opacity-60"
        >
          <KujiBoxIcon className="h-5 w-5" />
          <span>
            {phase === 'emerging'
              ? 'Drawing…'
              : shakeCount === 0
              ? 'Shake Box (0 / 3)'
              : `Shake Again (${shakeCount} / 3)`}
          </span>
        </button>
        <button
          type="button"
          onClick={quickDraw}
          disabled={phase !== 'idle'}
          className="rounded-xl border border-cedar/25 bg-washi-card px-4 py-3 text-sm font-semibold text-sumi transition hover:border-shu/40 hover:text-shu disabled:opacity-60"
        >
          Quick Draw
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={phase !== 'idle'}
            className="rounded-xl px-4 py-3 text-sm font-medium text-sumi-muted hover:text-sumi disabled:opacity-60"
          >
            Back to Slip
          </button>
        )}
      </div>

      {/* Subtle odds footnote */}
      <p className="mx-auto mt-6 max-w-md text-[11px] leading-relaxed text-sumi-faint">
        Hybrid odds: Classic shrine proportions gently nudged by your 2027 Nine Star Ki rank (#
        {profile.nineStar.rank2027}/9) and 丁未 Eto affinity ({profile.eto.affinity2027.badgeRomaji}).
        Current 大吉 chance: {daikichiPct}%.
      </p>
    </section>
  );
}
