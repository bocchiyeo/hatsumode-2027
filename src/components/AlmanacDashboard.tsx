import { useRef } from 'react';
import {
  Calendar,
  Compass,
  Ribbon,
  User,
} from 'lucide-react';
import type {
  BloodTypeOption,
  Full2027Profile,
  GenderOption,
  StoredDraw,
} from '../engine';
import { CalendarTab } from './CalendarTab';
import { CompassTab } from './CompassTab';
import { MusubidokoroTab } from './MusubidokoroTab';
import { ProfileTab } from './ProfileTab';

export type AlmanacTabKey =
  | 'profile'
  | 'compass'
  | 'calendar'
  | 'rack';

interface AlmanacDashboardProps {
  profile: Full2027Profile;
  activeTab: AlmanacTabKey;
  onChangeTab: (tab: AlmanacTabKey) => void;
  draws: StoredDraw[];
  activeDrawId: string | null;
  onSelectDraw: (draw: StoredDraw) => void;
  onToggleTie: (id: string) => void;
  onClearHistory: () => void;
  isSharedView: boolean;
  onUpdateOptional: (patch: { gender?: GenderOption; bloodType?: BloodTypeOption }) => void;
}

const TABS: Array<{
  key: AlmanacTabKey;
  label: string;
  kanji: string;
  icon: typeof User;
}> = [
  { key: 'profile', label: '2027 Profile', kanji: '運勢', icon: User },
  { key: 'compass', label: 'Compass', kanji: '方位盤', icon: Compass },
  { key: 'calendar', label: 'Lucky Days', kanji: '開運日', icon: Calendar },
  { key: 'rack', label: 'Tying Rack', kanji: '結び所', icon: Ribbon },
];

export function AlmanacDashboard({
  profile,
  activeTab,
  onChangeTab,
  draws,
  activeDrawId,
  onSelectDraw,
  onToggleTie,
  onClearHistory,
  isSharedView,
  onUpdateOptional,
}: AlmanacDashboardProps) {
  const tiedCount = draws.filter((d) => d.tied).length;
  const tabRefs = useRef<Partial<Record<AlmanacTabKey, HTMLButtonElement | null>>>({});

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextKey = TABS[(idx + 1) % TABS.length].key;
      onChangeTab(nextKey);
      tabRefs.current[nextKey]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevKey = TABS[(idx - 1 + TABS.length) % TABS.length].key;
      onChangeTab(prevKey);
      tabRefs.current[prevKey]?.focus();
    }
  };

  return (
    <section className="mx-auto mt-10 max-w-4xl border-t border-cedar/15 pt-8">
      <div className="mb-5 text-center">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-cedar uppercase">
          Reiwa 9 Interactive Almanac
        </p>
        <h2 className="mt-1 font-serif-jp text-2xl font-bold text-sumi sm:text-3xl">
          Your Full 2027 Fortune Guide
        </h2>
      </div>

      {/* Tab Navigation: wraps cleanly on narrow mobile viewports with no scrollbar */}
      <div
        role="tablist"
        aria-label="2027 Japanese Fortune Almanac Tabs"
        className="mb-5 flex flex-wrap justify-center gap-1.5"
      >
        {TABS.map((tab, idx) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              ref={(el) => {
                tabRefs.current[tab.key] = el;
              }}
              id={`tab-${tab.key}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`panel-${tab.key}`}
              tabIndex={active ? 0 : -1}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              onClick={() => onChangeTab(tab.key)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-shu/40 sm:px-3.5 ${
                active
                  ? 'border-shu bg-shu text-washi shadow-sm'
                  : 'border-cedar/20 bg-washi-card text-sumi-muted hover:border-shu/40 hover:text-sumi'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
              <span className="hidden font-serif-jp text-[11px] opacity-85 sm:inline">
                {tab.kanji}
              </span>
              {tab.key === 'rack' && tiedCount > 0 && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[9.5px] font-bold leading-none ${
                    active ? 'bg-washi/25 text-washi' : 'bg-pine-soft text-pine'
                  }`}
                >
                  {tiedCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Tab Content */}
      <div
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        tabIndex={0}
        className="focus:outline-none"
      >
        {activeTab === 'profile' && (
          <ProfileTab
            profile={profile}
            isSharedView={isSharedView}
            onUpdateOptional={onUpdateOptional}
          />
        )}
        {activeTab === 'compass' && <CompassTab profile={profile} />}
        {activeTab === 'calendar' && <CalendarTab />}
        {activeTab === 'rack' && (
          <MusubidokoroTab
            draws={draws}
            activeDrawId={activeDrawId}
            onSelectDraw={onSelectDraw}
            onToggleTie={onToggleTie}
            onClearHistory={onClearHistory}
          />
        )}
      </div>
    </section>
  );
}
