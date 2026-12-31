import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  buildSlipFromSeed,
  computeFull2027Profile,
  drawOmikuji,
  readSharePayloadFromHash,
  type BirthInput,
  type BloodTypeOption,
  type GenderOption,
  type OmikujiSlip as OmikujiSlipType,
  type StoredDraw,
} from './engine';
import { AlmanacDashboard, type AlmanacTabKey } from './components/AlmanacDashboard';
import { CompatibilityTab } from './components/CompatibilityTab';
import { EntrySanctuary } from './components/EntrySanctuary';
import { Header } from './components/Header';
import { OmikujiShaker } from './components/OmikujiShaker';
import { OmikujiSlip } from './components/OmikujiSlip';
import { setAudioMuted } from './utils/shrineAudio';
import {
  loadAudioMuted,
  loadStoredDraws,
  MAX_STORED_DRAWS,
  saveAudioMuted,
  saveStoredDraws,
} from './utils/storage';

type Stage = 'entry' | 'shaker' | 'result';

const DEFAULT_INPUT: BirthInput = {
  birthDate: '1999-05-14',
  gender: 'unspecified',
  bloodType: 'unspecified',
};

function clearHashPreservingQuery(): void {
  if (!window.location.hash) return;
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
}

export default function App() {
  const [muted, setMuted] = useState<boolean>(() => loadAudioMuted());
  const [draws, setDraws] = useState<StoredDraw[]>(() => loadStoredDraws());
  const [input, setInput] = useState<BirthInput>(DEFAULT_INPUT);
  const [stage, setStage] = useState<Stage>('entry');
  const [activeSlip, setActiveSlip] = useState<OmikujiSlipType | null>(null);
  const [activeDrawId, setActiveDrawId] = useState<string | null>(null);
  const [isSharedView, setIsSharedView] = useState(false);
  const [activeTab, setActiveTab] = useState<AlmanacTabKey>('profile');
  const [rackScrollRequest, setRackScrollRequest] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);
  const compatRef = useRef<HTMLElement>(null);
  const almanacRef = useRef<HTMLDivElement>(null);

  // Sync audio mute state
  useEffect(() => {
    setAudioMuted(muted);
    saveAudioMuted(muted);
  }, [muted]);

  // Persist draws locally
  useEffect(() => {
    saveStoredDraws(draws);
  }, [draws]);

  // Hydrate shared link (#kuji=...) on mount AND on browser hashchange / back-forward
  useEffect(() => {
    const hydrateFromHash = () => {
      const shared = readSharePayloadFromHash(window.location.hash);
      if (!shared) return;
      const sharedInput: BirthInput = {
        birthDate: shared.b,
        gender: shared.g,
        bloodType: shared.t,
      };
      const sharedProfile = computeFull2027Profile(sharedInput);
      const slip = buildSlipFromSeed(sharedProfile, shared.r, shared.s, shared.v, shared.o);
      setInput(sharedInput);
      setActiveSlip(slip);
      setActiveDrawId(null);
      setIsSharedView(true);
      setStage('result');
    };

    hydrateFromHash();
    window.addEventListener('hashchange', hydrateFromHash);
    return () => window.removeEventListener('hashchange', hydrateFromHash);
  }, []);

  const profile = useMemo(() => computeFull2027Profile(input), [input]);

  const hasOfficialForCurrentDate = useMemo(
    () => draws.some((d) => d.input.birthDate === input.birthDate && d.slip.isOfficial),
    [draws, input.birthDate]
  );

  const tiedCount = useMemo(() => draws.filter((d) => d.tied).length, [draws]);

  const activeDrawRecord = useMemo(
    () => draws.find((d) => d.id === activeDrawId) ?? null,
    [draws, activeDrawId]
  );

  const scrollToTop = () => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleJumpToCompatibility = () => {
    const behavior: ScrollBehavior = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
    compatRef.current?.scrollIntoView({ behavior, block: 'start' });
  };

  const handleEntrySubmit = (nextInput: BirthInput) => {
    clearHashPreservingQuery();
    setInput(nextInput);
    setIsSharedView(false);
    setActiveSlip(null);
    setActiveDrawId(null);
    setStage('shaker');
    scrollToTop();
  };

  const generateSlip = useCallback(() => {
    return drawOmikuji(profile, !hasOfficialForCurrentDate);
  }, [profile, hasOfficialForCurrentDate]);

  const handleDrawComplete = useCallback(
    (slip: OmikujiSlipType) => {
      const id = `draw-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      const entry: StoredDraw = {
        id,
        createdAt: new Date().toISOString(),
        input,
        slip,
        tied: false,
      };
      setDraws((prev) => [entry, ...prev].slice(0, MAX_STORED_DRAWS));
      setActiveSlip(slip);
      setActiveDrawId(id);
      setIsSharedView(false);
      setStage('result');
    },
    [input]
  );

  const handleToggleTieById = (id: string) => {
    setDraws((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              tied: !d.tied,
              tiedAt: !d.tied ? new Date().toISOString() : undefined,
            }
          : d
      )
    );
  };

  const handleUpdateOptional = (patch: {
    gender?: GenderOption;
    bloodType?: BloodTypeOption;
  }) => {
    if (isSharedView) return;
    const nextInput = { ...input, ...patch };
    setInput(nextInput);
    // Keep the active stored draw synchronized so selecting it later never wipes inline updates
    if (activeDrawId) {
      setDraws((prevDraws) =>
        prevDraws.map((d) => (d.id === activeDrawId ? { ...d, input: nextInput } : d))
      );
    }
  };

  const handleSelectStoredDraw = (draw: StoredDraw) => {
    clearHashPreservingQuery();
    setInput(draw.input);
    setActiveSlip(draw.slip);
    setActiveDrawId(draw.id);
    setIsSharedView(false);
    setStage('result');
    scrollToTop();
  };

  const handleOpenHistoryFromEntry = () => {
    if (draws.length === 0) return;
    handleSelectStoredDraw(draws[0]);
    setActiveTab('rack');
  };

  useEffect(() => {
    if (rackScrollRequest === 0 || stage !== 'result') return;
    setRackScrollRequest(0);
    const behavior: ScrollBehavior = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
    almanacRef.current?.scrollIntoView({ behavior, block: 'start' });
    const panel = document.getElementById('panel-rack');
    panel?.focus({ preventScroll: true });
  }, [rackScrollRequest, stage]);

  const handleOpenRack = () => {
    if (stage !== 'result') {
      if (draws.length === 0) return;
      clearHashPreservingQuery();
      setInput(draws[0].input);
      setActiveSlip(draws[0].slip);
      setActiveDrawId(draws[0].id);
      setIsSharedView(false);
      setStage('result');
    }
    setActiveTab('rack');
    setRackScrollRequest((n) => n + 1);
  };

  const handleReset = () => {
    clearHashPreservingQuery();
    setIsSharedView(false);
    setStage('entry');
    scrollToTop();
  };

  const handleClearHistory = () => {
    setDraws([]);
    setActiveDrawId(null);
  };

  return (
    <div ref={topRef} className="flex min-h-screen flex-col">
      <Header
        muted={muted}
        onToggleMute={() => setMuted((m) => !m)}
        showReset={stage !== 'entry'}
        onReset={handleReset}
        tiedCount={tiedCount}
        canOpenRack={stage === 'result' || draws.length > 0}
        onOpenRack={handleOpenRack}
      />

      <main className="flex-1 pb-16">
        {stage === 'entry' && (
          <EntrySanctuary
            initialInput={input}
            onSubmit={handleEntrySubmit}
            hasExistingDraws={draws.length > 0}
            onOpenHistory={handleOpenHistoryFromEntry}
          />
        )}

        {stage === 'shaker' && (
          <OmikujiShaker
            profile={profile}
            isOfficialNext={!hasOfficialForCurrentDate}
            generateSlip={generateSlip}
            onDrawComplete={handleDrawComplete}
            onCancel={activeSlip ? () => setStage('result') : undefined}
          />
        )}

        {stage === 'result' && activeSlip && (
          <div className="px-4 py-8 sm:px-6 sm:py-10">
            <OmikujiSlip
              profile={profile}
              slip={activeSlip}
              isTied={Boolean(activeDrawRecord?.tied)}
              isSharedView={isSharedView}
              onTieToggle={
                activeDrawId ? () => handleToggleTieById(activeDrawId) : undefined
              }
              onRedraw={() => {
                setStage('shaker');
                scrollToTop();
              }}
              onJumpToCompatibility={handleJumpToCompatibility}
              onStartOwn={() => {
                clearHashPreservingQuery();
                setIsSharedView(false);
                setStage('entry');
                scrollToTop();
              }}
            />

            {/* Next Step: Promoted Compatibility Checker */}
            <section
              ref={compatRef}
              aria-labelledby="compat-section-heading"
              className="mx-auto mt-10 max-w-4xl scroll-mt-20 border-t border-cedar/15 pt-8"
            >
              <div className="mb-5 text-center">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-shu uppercase">
                  Next Step · 相性占い
                </p>
                <h2
                  id="compat-section-heading"
                  className="mt-1 font-serif-jp text-2xl font-bold text-sumi sm:text-3xl"
                >
                  Check Your 2027 Compatibility
                </h2>
                <p className="mx-auto mt-1.5 max-w-lg text-xs text-sumi-muted sm:text-sm">
                  Curious how your 2027 fortune aligns with a friend, partner, or teammate? Enter
                  their birthdate below.
                </p>
              </div>
              <CompatibilityTab primaryBirthDate={profile.input.birthDate} />
            </section>

            <div ref={almanacRef} className="scroll-mt-20">
              <AlmanacDashboard
                profile={profile}
                activeTab={activeTab}
                onChangeTab={setActiveTab}
                draws={draws}
                activeDrawId={activeDrawId}
                onSelectDraw={handleSelectStoredDraw}
                onToggleTie={handleToggleTieById}
                onClearHistory={handleClearHistory}
                isSharedView={isSharedView}
                onUpdateOptional={handleUpdateOptional}
              />
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-cedar/15 bg-washi-deep/45 px-4 py-6 text-center text-[11px] leading-relaxed text-sumi-faint">
        <p className="font-serif-jp text-xs font-semibold text-sumi-muted">
          令和九年 · 丁未 (2027) · Hatsumōde Kuji
        </p>
        <p className="mt-1">
          Grounded in traditional Japanese Kyūsei Kigaku (立春 cutoff), 60-year Eto, Kazoe-doshi
          Yakudoshi, Kaiunbi calendar dates, and New Year pop-culture 576-way rankings. Offered for
          cultural joy and reflection. Frontend-only, zero tracking.
        </p>
      </footer>
    </div>
  );
}
