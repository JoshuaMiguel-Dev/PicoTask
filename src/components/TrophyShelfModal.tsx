import { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  savePinnedTrophyId,
  type TrophyCategory,
  type TrophyId,
  type TrophyProgress,
} from '../utils/achievementUtils';

interface TrophyShelfModalProps {
  isOpen: boolean;
  onClose: () => void;
  trophies: TrophyProgress[];
  unlockedCount: number;
  totalCount: number;
  pinnedId: TrophyId | null;
  onPinChange: (nextId: TrophyId | null) => void;
}

const CATEGORY_FILTERS: { id: 'all' | TrophyCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'tasks', label: 'Tasks' },
  { id: 'focus', label: 'Focus' },
  { id: 'life', label: 'Life' },
  { id: 'arcade', label: 'Arcade' },
];

/**
 * Crisp 8-Bit Pixel Trophy Cup SVG Icon (colored when unlocked, silhouetted when locked).
 */
export function PixelTrophyIcon({
  unlocked,
  color = '#FFA300',
  className = 'w-6 h-6',
}: {
  unlocked: boolean;
  color?: string;
  className?: string;
}) {
  const main = unlocked ? color : '#9CA3AF';
  const hi = unlocked ? '#FFF1E8' : '#CBD5E1';
  const dark = '#1D2B53';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {/* Handles */}
      <rect x="1" y="2" width="2" height="3" fill={dark} />
      <rect x="9" y="2" width="2" height="3" fill={dark} />
      {/* Cup body */}
      <rect x="2" y="1" width="8" height="6" fill={dark} />
      <rect x="3" y="2" width="6" height="4" fill={main} />
      <rect x="4" y="2" width="2" height="2" fill={hi} />
      {/* Stem & base */}
      <rect x="5" y="7" width="2" height="2" fill={dark} />
      <rect x="3" y="9" width="6" height="2" fill={dark} />
      <rect x="4" y="9" width="4" height="1" fill={main} />
    </svg>
  );
}

export default function TrophyShelfModal({
  isOpen,
  onClose,
  trophies,
  unlockedCount,
  totalCount,
  pinnedId,
  onPinChange,
}: TrophyShelfModalProps) {
  const [filter, setFilter] = useState<'all' | TrophyCategory>('all');

  if (!isOpen) return null;

  const visible =
    filter === 'all' ? trophies : trophies.filter((t) => t.category === filter);

  const milestones = [
    { count: 5, label: 'Trophy Crown' },
    { count: 10, label: 'Diamond Halo' },
    { count: 15, label: 'Legend Aura' },
  ];

  function handlePinToggle(id: TrophyId) {
    const next = pinnedId === id ? null : id;
    savePinnedTrophyId(next);
    onPinChange(next);
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pixel Trophy Shelf"
      className="fixed inset-0 z-[9999] bg-pico-navy/85 p-3 flex items-center justify-center overflow-hidden touch-none"
    >
      <div className="w-full max-w-md max-h-[90dvh] flex flex-col pixel-card-peach border-4 border-pico-navy overflow-hidden">
        {/* Header */}
        <div className="shrink-0 p-3.5 sm:p-4 pb-2.5 border-b-2 border-pico-navy flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <PixelTrophyIcon unlocked color="#FFA300" className="w-4 h-4" />
            <h2 className="font-heading text-[10px] sm:text-xs uppercase text-pico-navy">
              // Pixel Trophy Shelf
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="bg-pico-navy text-pico-cream px-2 py-0.5 font-heading text-[8px] uppercase tabular-nums">
              {unlockedCount}/{totalCount}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="pixel-btn px-2 py-0.5 bg-pico-red text-pico-cream font-heading text-[8px] uppercase"
            >
              X
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="pico-scroll flex-1 min-h-0 p-3.5 sm:p-4 space-y-3">
          {/* Secret Milestone Cosmetics Progress Bar */}
          <div className="bg-pico-cream border-2 border-pico-navy p-2.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-heading text-[8px] uppercase text-pico-navy">
                Secret Wardrobe Rewards:
              </span>
              <span className="font-heading text-[7px] uppercase text-pico-gray">
                Equip in [Style]
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {milestones.map((m) => {
                const earned = unlockedCount >= m.count;
                return (
                  <div
                    key={m.count}
                    className={`border-2 border-pico-navy p-1.5 text-center ${
                      earned
                        ? 'bg-pico-green text-pico-cream'
                        : 'bg-pico-peach/60 text-pico-navy opacity-75'
                    }`}
                  >
                    <span className="font-heading text-[7px] uppercase block">
                      {earned ? '★ UNLOCKED' : `${m.count} TROPHIES`}
                    </span>
                    <span className="text-[11px] font-bold block truncate">
                      {m.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="grid grid-cols-5 gap-1">
            {CATEGORY_FILTERS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`pixel-btn py-1 font-heading text-[6px] sm:text-[7px] uppercase ${
                  filter === cat.id
                    ? 'bg-pico-navy text-pico-cream'
                    : 'bg-pico-cream text-pico-navy'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Trophy Cards */}
          <div className="space-y-2">
            {visible.map((t) => {
              const isPinned = pinnedId === t.id;
              return (
                <article
                  key={t.id}
                  className={`border-2 border-pico-navy p-2.5 flex items-center gap-2.5 ${
                    t.unlocked ? 'bg-pico-cream' : 'bg-pico-cream/65 opacity-85'
                  }`}
                >
                  <div
                    className={`w-10 h-10 shrink-0 border-2 border-pico-navy flex items-center justify-center ${
                      t.unlocked ? 'bg-pico-peach' : 'bg-pico-cream'
                    }`}
                  >
                    <PixelTrophyIcon
                      unlocked={t.unlocked}
                      color={t.accentColor}
                      className="w-6 h-6"
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h3 className="font-heading text-[8px] sm:text-[9px] uppercase text-pico-navy">
                        {t.name}
                      </h3>
                      <span className="bg-pico-navy text-pico-cream px-1 py-0.5 font-heading text-[6px] uppercase">
                        {t.titleReward}
                      </span>
                    </div>

                    <p className="text-xs text-pico-gray leading-tight">
                      {t.description}
                    </p>

                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-pico-peach border border-pico-navy">
                        <div
                          className={`h-full ${
                            t.unlocked ? 'bg-pico-green' : 'bg-pico-blue'
                          }`}
                          style={{ width: `${t.pct}%` }}
                        />
                      </div>
                      <span className="font-heading text-[6px] uppercase text-pico-navy tabular-nums shrink-0">
                        {Math.min(t.current, t.target)}/{t.target} {t.unit}
                      </span>
                    </div>
                  </div>

                  {t.unlocked ? (
                    <button
                      type="button"
                      onClick={() => handlePinToggle(t.id)}
                      className={`pixel-btn min-h-8 px-2 py-1 font-heading text-[7px] uppercase shrink-0 ${
                        isPinned
                          ? 'bg-pico-green text-pico-cream'
                          : 'bg-pico-blue text-pico-navy'
                      }`}
                    >
                      {isPinned ? 'Pinned' : 'Pin'}
                    </button>
                  ) : (
                    <span className="font-heading text-[7px] uppercase text-pico-gray shrink-0 px-1">
                      Locked
                    </span>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 p-3 border-t-2 border-pico-navy bg-pico-peach">
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn w-full min-h-10 py-2 bg-pico-cream text-pico-navy font-heading text-[9px] uppercase"
          >
            [Close Trophies]
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
