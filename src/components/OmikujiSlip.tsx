import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  Check,
  Download,
  HeartHandshake,
  Link2,
  RefreshCw,
  Ribbon,
  ScrollText,
} from 'lucide-react';
import type { Full2027Profile, OmikujiSlip } from '../engine';
import { buildShareUrl } from '../engine/shareCodec';
import { downloadOmikujiCardPng } from '../utils/cardCanvas';
import { playTieKnot } from '../utils/shrineAudio';

interface OmikujiSlipProps {
  profile: Full2027Profile;
  slip: OmikujiSlip;
  isTied: boolean;
  isSharedView: boolean;
  onTieToggle?: () => void;
  onRedraw: () => void;
  onJumpToCompatibility?: () => void;
  onStartOwn?: () => void;
}

export function OmikujiSlip({
  profile,
  slip,
  isTied,
  isSharedView,
  onTieToggle,
  onRedraw,
  onJumpToCompatibility,
  onStartOwn,
}: OmikujiSlipProps) {
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleDownload = async () => {
    setActionError(null);
    setDownloading(true);
    try {
      await downloadOmikujiCardPng(profile, slip);
    } catch {
      setActionError('Could not render PNG card in this browser.');
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyShare = async () => {
    setActionError(null);
    const url = buildShareUrl({
      b: profile.input.birthDate,
      g: profile.input.gender,
      t: profile.input.bloodType,
      r: slip.tier,
      s: slip.stickNumber,
      v: slip.variantSeed,
      o: slip.isOfficial,
    });

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback prompt if clipboard API blocked
      window.prompt('Copy your shareable 2027 Omikuji link:', url);
    }
  };

  const handleTie = () => {
    if (!onTieToggle) return;
    playTieKnot();
    onTieToggle();
  };

  return (
    <div className="mx-auto max-w-2xl animate-slip-unfold">
      {isSharedView && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo/20 bg-indigo-soft/75 px-4 py-2.5 text-xs text-indigo">
          <span className="font-medium">
            Viewing a shared 2027 Omikuji slip ({profile.nineStar.kanji} · {profile.eto.fullKanji}).
          </span>
          {onStartOwn && (
            <button
              type="button"
              onClick={onStartOwn}
              className="rounded-lg bg-indigo px-3 py-1 font-semibold text-washi hover:opacity-90"
            >
              Draw Your Own
            </button>
          )}
        </div>
      )}

      {/* Official Omikuji Paper Slip */}
      <article className="slip-frame overflow-hidden rounded-lg px-5 py-7 sm:px-9 sm:py-9">
        {/* Top Row: Year & Official Seal */}
        <div className="flex items-start justify-between gap-4 border-b border-cedar/15 pb-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-cedar uppercase">
              令和九年 · 丁未 · Reiwa 9 (2027)
            </p>
            <p className="mt-1 font-serif-jp text-sm text-sumi-muted">
              御神籤 · Stick <strong className="text-sumi">#{slip.stickNumber}</strong> (第
              {slip.stickNumber}番)
            </p>
          </div>

          {slip.isOfficial && (
            <div
              className="hanko-seal flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-sm bg-shu-soft/40 font-serif-jp leading-none"
              title="Your official first Hatsumōde draw of 2027"
            >
              <span className="text-xs font-bold">初詣</span>
              <span className="mt-0.5 text-[10px] font-bold tracking-wider">2027</span>
            </div>
          )}
        </div>

        {/* Center Fortune Tier Banner */}
        <div className="py-6 text-center">
          <div className="inline-flex flex-col items-center">
            <span
              className="font-serif-jp text-6xl font-extrabold leading-none tracking-widest sm:text-7xl"
              style={{ color: slip.tierMeta.accentHex }}
            >
              {slip.tierMeta.kanji}
            </span>
            <span className="mt-3 font-serif-jp text-xl font-bold text-sumi sm:text-2xl">
              {slip.tierMeta.romaji}{' '}
              <span className="font-sans text-sm font-medium text-sumi-muted">
                ({slip.tierMeta.english})
              </span>
            </span>
            <span
              className="mt-2 inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[11px] font-semibold"
              style={{
                backgroundColor: slip.tierMeta.badgeBgHex,
                color: slip.tierMeta.accentHex,
              }}
            >
              <ScrollText className="h-3 w-3" />
              <span>Your personalized draw odds: {slip.probabilityOddsPct}%</span>
            </span>
          </div>
        </div>

        {/* Poetic Verse Block */}
        <div className="mx-auto mb-6 max-w-lg rounded-xl border border-kinpaku/35 bg-washi/80 px-5 py-5 text-center">
          <div className="space-y-1.5 font-serif-jp text-sm italic leading-relaxed text-sumi sm:text-base">
            {slip.verseLines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          <p className="mt-3 text-[10px] tracking-wider text-sumi-faint uppercase">
            {slip.verseTranslationNote}
          </p>
        </div>

        <p className="mx-auto mb-7 max-w-lg text-center text-sm leading-relaxed text-sumi-muted">
          {slip.summary}
        </p>

        {/* 8 Traditional Shrine Clauses */}
        <div className="grid gap-3 sm:grid-cols-2">
          {slip.clauses.map((clause) => (
            <div
              key={clause.key}
              className="rounded-lg border border-cedar/15 bg-washi/55 px-4 py-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-serif-jp text-sm font-bold text-shu">
                  {clause.labelKanji}{' '}
                  <span className="font-sans text-xs font-semibold text-sumi">
                    {clause.labelEn}
                  </span>
                </h3>
                <span className="text-[10px] text-sumi-faint">{clause.labelRomaji}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-sumi-muted">{clause.text}</p>
            </div>
          ))}
        </div>

        {/* Lucky Color, Charm & Direction Strip */}
        <div className="mt-6 grid gap-3 rounded-xl border border-cedar/15 bg-washi-deep/75 p-4 sm:grid-cols-3">
          <div>
            <p className="text-[10px] font-semibold tracking-wider text-sumi-faint uppercase">
              Lucky Color · 開運色
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <span
                className="h-5 w-5 rounded-full border border-sumi/20 shadow-xs"
                style={{ backgroundColor: slip.luckyColor.hex }}
              />
              <span className="font-serif-jp text-sm font-bold text-sumi">
                {slip.luckyColor.kanji}{' '}
                <span className="font-sans text-xs font-medium text-sumi-muted">
                  {slip.luckyColor.name.split(' ')[0]}
                </span>
              </span>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-semibold tracking-wider text-sumi-faint uppercase">
              Lucky Charm · 護符
            </p>
            <p className="mt-1 font-serif-jp text-sm font-bold text-sumi">{slip.luckyItem.name}</p>
            <p className="mt-0.5 text-[11px] leading-snug text-sumi-muted">{slip.luckyItem.note}</p>
          </div>

          <div>
            <p className="text-[10px] font-semibold tracking-wider text-sumi-faint uppercase">
              Lucky Direction · 吉方
            </p>
            <p className="mt-1 font-serif-jp text-sm font-bold text-pine">
              {slip.luckyDirection.label}
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-sumi-muted">
              {slip.luckyDirection.note}
            </p>
          </div>
        </div>

        {/* Shrine Etiquette Banner (Extra emphasis for Kyō / Daikyō) */}
        <div
          className={`mt-5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
            slip.tierMeta.isUnlucky
              ? 'border-shu/35 bg-shu-soft/65 text-sumi'
              : 'border-pine/25 bg-pine-soft/55 text-sumi'
          }`}
        >
          <strong className="font-serif-jp">
            {slip.tierMeta.isUnlucky ? 'Shrine Etiquette (Leave Misfortune Behind): ' : 'Shrine Etiquette: '}
          </strong>
          {slip.tierMeta.etiquetteNote}
        </div>
      </article>

      {/* Action Buttons */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
        {!isSharedView && onTieToggle && (
          <button
            type="button"
            onClick={handleTie}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
              isTied
                ? 'border-pine bg-pine text-washi shadow-sm'
                : slip.tierMeta.isUnlucky
                ? 'border-shu bg-shu text-washi shadow-sm hover:bg-shu-dark'
                : 'border-cedar/25 bg-washi-card text-sumi hover:border-shu/50 hover:text-shu'
            }`}
          >
            <Ribbon className="h-4 w-4" />
            <span>{isTied ? 'Tied to Musubidokoro ✓' : 'Tie to Shrine Rack (結ぶ)'}</span>
          </button>
        )}

        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading}
          className="inline-flex items-center gap-2 rounded-xl border border-cedar/25 bg-washi-card px-4 py-2.5 text-sm font-semibold text-sumi transition hover:border-kinpaku hover:text-cedar disabled:opacity-60"
        >
          <Download className="h-4 w-4" />
          <span>{downloading ? 'Rendering PNG…' : 'Save Keepsake PNG'}</span>
        </button>

        <button
          type="button"
          onClick={handleCopyShare}
          title="Note: Share links encode your birthdate, optional gender & blood type so recipients can see your exact 2027 slip."
          className="inline-flex items-center gap-2 rounded-xl border border-cedar/25 bg-washi-card px-4 py-2.5 text-sm font-semibold text-sumi transition hover:border-indigo hover:text-indigo"
        >
          {copied ? <Check className="h-4 w-4 text-pine" /> : <Link2 className="h-4 w-4" />}
          <span>{copied ? 'Link Copied!' : 'Copy Share Link'}</span>
        </button>

        {!isSharedView && (
          <button
            type="button"
            onClick={onRedraw}
            className="inline-flex items-center gap-2 rounded-xl border border-cedar/20 bg-washi-deep px-4 py-2.5 text-sm font-semibold text-sumi-muted transition hover:border-cedar/40 hover:text-sumi"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Draw Again</span>
          </button>
        )}

        {onJumpToCompatibility && (
          <button
            type="button"
            onClick={onJumpToCompatibility}
            className="inline-flex items-center gap-1.5 rounded-xl border border-shu/35 bg-shu-soft/65 px-4 py-2.5 text-sm font-semibold text-shu transition hover:bg-shu hover:text-washi focus:outline-none focus-visible:ring-2 focus-visible:ring-shu/40"
          >
            <HeartHandshake className="h-4 w-4" />
            <span>Check Compatibility</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <p className="mt-2.5 text-center text-[10.5px] text-sumi-faint">
        Share links include your birthdate, optional gender &amp; blood type inside the URL hash so
        friends can view your exact 2027 reading. No server stores it.
      </p>

      {actionError && (
        <p className="mt-2 text-center text-xs font-medium text-shu">{actionError}</p>
      )}
    </div>
  );
}
