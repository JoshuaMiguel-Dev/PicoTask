import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  applyLegacyStreakRestore,
  markLegacyRestoreStatus,
} from '../utils/streakUtils';

interface LegacyStreakRestoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRestored: () => void;
  bestStreakCount: number;
  completedTodayCount: number;
}

/**
 * One-time Streak Selector strictly for existing PicoTask users whose streak
 * ended before the Streak Saver feature existed. Capped to `1..bestStreakCount`.
 */
export default function LegacyStreakRestoreModal({
  isOpen,
  onClose,
  onRestored,
  bestStreakCount,
  completedTodayCount,
}: LegacyStreakRestoreModalProps) {
  const [selectedDays, setSelectedDays] = useState<number>(bestStreakCount);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedDays(Math.max(1, bestStreakCount));
  }, [isOpen, bestStreakCount]);

  if (!isOpen) return null;

  function handleConfirmRestore() {
    applyLegacyStreakRestore(
      selectedDays,
      bestStreakCount,
      completedTodayCount,
    );
    onRestored();
    onClose();
  }

  function handleDismissForever() {
    markLegacyRestoreStatus('dismissed');
    onRestored();
    onClose();
  }

  const clamped = Math.max(1, Math.min(bestStreakCount, selectedDays));

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Restore Previous Streak"
      className="fixed inset-0 z-[9999] bg-pico-navy/85 p-3 flex items-center justify-center overflow-hidden touch-none"
    >
      <div className="w-full max-w-sm pixel-card-peach p-4 space-y-3.5 border-4 border-pico-navy">
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-pico-navy pb-2">
          <span className="font-heading text-[10px] uppercase text-pico-navy">
            // Legacy Streak Restore
          </span>
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn px-2 py-0.5 bg-pico-red text-pico-cream font-heading text-[8px] uppercase"
          >
            X
          </button>
        </div>

        {/* Info Box */}
        <div className="bg-pico-cream border-2 border-pico-navy p-3 space-y-1.5">
          <span className="inline-block bg-pico-orange border border-pico-navy px-1.5 py-0.5 font-heading text-[7px] uppercase text-pico-navy">
            Existing Users Only • 1× Use
          </span>
          <p className="text-xs sm:text-sm font-bold text-pico-navy leading-snug">
            Lost your streak before Streak Saver launched? Select the streak you want to restore (up to your Best Streak of{' '}
            <span className="text-pico-green">{bestStreakCount}D</span>).
          </p>
        </div>

        {/* Streak Stepper & Slider (1..bestStreakCount) */}
        <div className="bg-pico-cream border-2 border-pico-navy p-3 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={clamped <= 1}
              onClick={() => setSelectedDays((d) => Math.max(1, d - 1))}
              aria-label="Decrease days"
              className="pixel-btn min-w-10 min-h-10 bg-pico-peach text-pico-navy font-heading text-sm disabled:opacity-40"
            >
              -
            </button>

            <div className="text-center">
              <span className="font-heading text-lg text-pico-navy tabular-nums block">
                {clamped}D
              </span>
              <span className="font-heading text-[7px] uppercase text-pico-gray">
                Max: {bestStreakCount}D
              </span>
            </div>

            <button
              type="button"
              disabled={clamped >= bestStreakCount}
              onClick={() =>
                setSelectedDays((d) => Math.min(bestStreakCount, d + 1))
              }
              aria-label="Increase days"
              className="pixel-btn min-w-10 min-h-10 bg-pico-peach text-pico-navy font-heading text-sm disabled:opacity-40"
            >
              +
            </button>
          </div>

          {bestStreakCount > 1 && (
            <input
              type="range"
              min={1}
              max={bestStreakCount}
              value={clamped}
              onChange={(e) => setSelectedDays(Number(e.target.value))}
              aria-label="Select streak days to restore"
              className="w-full accent-pico-green cursor-pointer"
            />
          )}

          {/* Quick Pick Buttons */}
          {bestStreakCount >= 4 && (
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedDays(1)}
                className="pixel-btn py-1 bg-pico-peach text-pico-navy font-heading text-[7px] uppercase"
              >
                1D
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedDays(Math.max(1, Math.floor(bestStreakCount / 2)))
                }
                className="pixel-btn py-1 bg-pico-peach text-pico-navy font-heading text-[7px] uppercase"
              >
                {Math.max(1, Math.floor(bestStreakCount / 2))}D
              </button>
              <button
                type="button"
                onClick={() => setSelectedDays(bestStreakCount)}
                className="pixel-btn py-1 bg-pico-blue text-pico-navy font-heading text-[7px] uppercase"
              >
                Best ({bestStreakCount}D)
              </button>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="space-y-2">
          <button
            type="button"
            onClick={handleConfirmRestore}
            className="pixel-btn w-full min-h-11 py-2 bg-pico-green text-pico-cream font-heading text-[9px] uppercase"
          >
            [Restore {clamped}D Streak]
          </button>
          <button
            type="button"
            onClick={handleDismissForever}
            className="pixel-btn w-full min-h-9 py-1.5 bg-pico-cream text-pico-gray font-heading text-[7px] uppercase"
          >
            Dismiss Permanently
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
