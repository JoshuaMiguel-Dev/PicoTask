import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import PixelCat, { type CatAccessory, type CatVariant } from './PixelCat';
import {
  addFrozenStreakDates,
  consumeMonthlyStreakSaver,
  getMonthlySaverStatus,
} from '../utils/streakUtils';

interface StreakRescueModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRescued: () => void;
  missedGapDates: string[];
  rescuableStreakCount: number;
  catName: string;
  catVariant: CatVariant;
  catAccessories: CatAccessory[];
}

type RescuePhase = 'intro' | 'playing' | 'won' | 'lost';

const MAX_TRIES = 3;
const REQUIRED_HITS = 3;

interface RoundConfig {
  zoneStart: number;
  zoneWidth: number;
  speed: number; // % per second
}

function getRoundConfig(hitIndex: number): RoundConfig {
  // Gets slightly tighter & faster across the 3 consecutive hits while staying fair on mobile!
  if (hitIndex === 0) {
    return { zoneStart: 35, zoneWidth: 30, speed: 92 };
  }
  if (hitIndex === 1) {
    return { zoneStart: 38, zoneWidth: 24, speed: 112 };
  }
  return { zoneStart: 40, zoneWidth: 20, speed: 132 };
}

/**
 * 8-Bit Timing Bar / Cat Catch Rescue Mini-Game (Silent, 3 Tries, 3 Hits in a Row).
 * Spends 1 monthly Streak Saver per rescue session (5/month, resets on the 1st).
 */
export default function StreakRescueModal({
  isOpen,
  onClose,
  onRescued,
  missedGapDates,
  rescuableStreakCount,
  catName,
  catVariant,
  catAccessories,
}: StreakRescueModalProps) {
  const [phase, setPhase] = useState<RescuePhase>('intro');
  const [triesLeft, setTriesLeft] = useState<number>(MAX_TRIES);
  const [hits, setHits] = useState<number>(0);
  const [markerPos, setMarkerPos] = useState<number>(12);
  const [feedback, setFeedback] = useState<string>('');
  const [saversLeft, setSaversLeft] = useState<number>(
    () => getMonthlySaverStatus().remaining,
  );

  const posRef = useRef<number>(12);
  const dirRef = useRef<1 | -1>(1);
  const lastTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const roundCfg = getRoundConfig(hits);

  // Reset modal state whenever opened
  useEffect(() => {
    if (!isOpen) return;
    setPhase('intro');
    setTriesLeft(MAX_TRIES);
    setHits(0);
    setMarkerPos(12);
    posRef.current = 12;
    dirRef.current = 1;
    setFeedback('');
    setSaversLeft(getMonthlySaverStatus().remaining);
  }, [isOpen]);

  // Smooth requestAnimationFrame oscillation loop during `'playing'`
  useEffect(() => {
    if (!isOpen || phase !== 'playing') {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimeRef.current = null;
      return;
    }

    const speed = getRoundConfig(hits).speed;

    function step(ts: number) {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = ts;
      }
      const dt = Math.min(0.05, (ts - lastTimeRef.current) / 1000);
      lastTimeRef.current = ts;

      let nextPos = posRef.current + dirRef.current * speed * dt;
      if (nextPos >= 96) {
        nextPos = 96;
        dirRef.current = -1;
      } else if (nextPos <= 4) {
        nextPos = 4;
        dirRef.current = 1;
      }

      posRef.current = nextPos;
      setMarkerPos(nextPos);
      rafRef.current = window.requestAnimationFrame(step);
    }

    rafRef.current = window.requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimeRef.current = null;
    };
  }, [isOpen, phase, hits]);

  function startRescueSession() {
    const consumed = consumeMonthlyStreakSaver();
    if (!consumed) {
      setSaversLeft(0);
      setFeedback('No monthly Savers left! Resets on the 1st of next month.');
      return;
    }

    setSaversLeft(getMonthlySaverStatus().remaining);
    setTriesLeft(MAX_TRIES);
    setHits(0);
    posRef.current = 8;
    dirRef.current = 1;
    setMarkerPos(8);
    setFeedback('Tap [CATCH!] when the paw enters the green zone!');
    setPhase('playing');
  }

  const handleCatchAttempt = useCallback(() => {
    if (phase !== 'playing') return;

    const cfg = getRoundConfig(hits);
    const current = posRef.current;
    const isInside =
      current >= cfg.zoneStart && current <= cfg.zoneStart + cfg.zoneWidth;

    if (isInside) {
      const nextHits = hits + 1;
      if (nextHits >= REQUIRED_HITS) {
        addFrozenStreakDates(missedGapDates);
        setHits(REQUIRED_HITS);
        setFeedback(`Purrfect! ${rescuableStreakCount}D streak bridged!`);
        setPhase('won');
        onRescued();
      } else {
        setHits(nextHits);
        setFeedback(`NICE CATCH! (${nextHits}/${REQUIRED_HITS}) — Keep going!`);
      }
      return;
    }

    // Missed the safe zone -> costs 1 try and resets the 3-in-a-row counter
    const nextTries = triesLeft - 1;
    setTriesLeft(nextTries);
    setHits(0);

    if (nextTries <= 0) {
      setFeedback('Out of tries! That attempt used 1 monthly Saver.');
      setPhase('lost');
    } else {
      setFeedback(`Missed! ${nextTries} ${nextTries === 1 ? 'try' : 'tries'} left — hits reset.`);
    }
  }, [phase, hits, triesLeft, missedGapDates, rescuableStreakCount, onRescued]);

  // Keyboard support (Space / Enter) while playing
  useEffect(() => {
    if (!isOpen || phase !== 'playing') return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        handleCatchAttempt();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, phase, handleCatchAttempt]);

  if (!isOpen) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Streak Saver Rescue Mini-Game"
      className="fixed inset-0 z-[9999] bg-pico-navy/85 p-3 flex items-center justify-center overflow-hidden touch-none"
    >
      <div className="w-full max-w-sm pixel-card-peach p-4 space-y-3.5 border-4 border-pico-navy">
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-pico-navy pb-2">
          <div className="flex items-center gap-1.5">
            <span className="font-heading text-[10px] uppercase text-pico-navy">
              // Streak Rescue
            </span>
            <span className="bg-pico-blue border border-pico-navy px-1.5 py-0.5 font-heading text-[7px] uppercase text-pico-navy tabular-nums">
              Savers: {saversLeft}/5
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn px-2 py-0.5 bg-pico-red text-pico-cream font-heading text-[8px] uppercase"
          >
            X
          </button>
        </div>

        {/* Cat Preview & Status */}
        <div className="bg-pico-cream border-2 border-pico-navy p-3 flex flex-col items-center text-center space-y-1.5">
          <PixelCat
            mood={phase === 'won' ? 'happy' : phase === 'lost' ? 'sad' : 'neutral'}
            size="md"
            isPetted={phase === 'won'}
            variant={catVariant}
            accessories={catAccessories}
          />
          <p className="font-heading text-[9px] uppercase text-pico-navy">
            {phase === 'won'
              ? `${catName}'S ${rescuableStreakCount}D STREAK SAVED!`
              : phase === 'lost'
                ? 'RESCUE FAILED!'
                : `RESCUE ${rescuableStreakCount}D STREAK (${missedGapDates.length}D MISSED)`}
          </p>
        </div>

        {/* Intro Phase */}
        {phase === 'intro' && (
          <div className="space-y-3">
            <div className="bg-pico-cream border-2 border-pico-navy p-3 text-xs sm:text-sm font-bold text-pico-navy space-y-1.5">
              <p>
                Freeze {missedGapDates.length} missed{' '}
                {missedGapDates.length === 1 ? 'day' : 'days'} and bridge your{' '}
                <span className="text-pico-green">{rescuableStreakCount}D streak</span>!
              </p>
              <p className="text-xs text-pico-gray font-normal">
                Stop the moving paw inside the green safe zone <strong>3× in a row</strong>.
                You get <strong>3 tries</strong> per Saver (5 Savers/month, resets on the 1st).
              </p>
            </div>

            {feedback && (
              <p className="text-xs font-bold text-pico-red">&gt; {feedback}</p>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={saversLeft <= 0}
                onClick={startRescueSession}
                className="pixel-btn flex-1 min-h-11 py-2 bg-pico-green text-pico-cream font-heading text-[9px] uppercase disabled:opacity-45"
              >
                [Start Rescue (-1 Saver)]
              </button>
              <button
                type="button"
                onClick={onClose}
                className="pixel-btn min-h-11 px-3 py-2 bg-pico-cream text-pico-navy font-heading text-[9px] uppercase"
              >
                Later
              </button>
            </div>
          </div>
        )}

        {/* Playing Phase: Timing Bar Mini-Game */}
        {phase === 'playing' && (
          <div className="space-y-3">
            {/* Hits & Tries HUD */}
            <div className="flex items-center justify-between gap-2 bg-pico-cream border-2 border-pico-navy px-2.5 py-2">
              <div className="flex items-center gap-1">
                <span className="font-heading text-[7px] uppercase text-pico-navy mr-1">
                  Hits:
                </span>
                {[0, 1, 2].map((idx) => (
                  <span
                    key={idx}
                    className={`w-4 h-4 border-2 border-pico-navy flex items-center justify-center font-heading text-[8px] ${
                      hits > idx
                        ? 'bg-pico-green text-pico-cream'
                        : 'bg-pico-peach text-pico-navy/30'
                    }`}
                  >
                    {hits > idx ? '✓' : '·'}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-1">
                <span className="font-heading text-[7px] uppercase text-pico-navy mr-1">
                  Tries:
                </span>
                {[0, 1, 2].map((idx) => (
                  <span
                    key={idx}
                    className={`font-heading text-xs leading-none ${
                      idx < triesLeft ? 'text-pico-red' : 'text-pico-gray/35'
                    }`}
                  >
                    ♥
                  </span>
                ))}
              </div>
            </div>

            {/* Interactive 8-Bit Timing Track */}
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                handleCatchAttempt();
              }}
              aria-label="Catch inside green zone"
              className="relative w-full h-12 bg-pico-navy border-4 border-pico-navy overflow-hidden block cursor-pointer select-none"
            >
              {/* Track background */}
              <div className="absolute inset-0 bg-pico-cream" />

              {/* Green Safe Zone */}
              <div
                className="absolute top-0 bottom-0 bg-pico-green border-x-2 border-pico-navy"
                style={{
                  left: `${roundCfg.zoneStart}%`,
                  width: `${roundCfg.zoneWidth}%`,
                }}
              />

              {/* Center Bullseye Guide */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-pico-cream/70"
                style={{
                  left: `${roundCfg.zoneStart + roundCfg.zoneWidth / 2}%`,
                }}
              />

              {/* Moving Pixel Marker */}
              <div
                className="absolute top-1 bottom-1 w-3 -ml-1.5 bg-pico-red border-2 border-pico-navy flex items-center justify-center"
                style={{ left: `${markerPos}%` }}
              >
                <span className="w-1 h-2 bg-pico-cream block" />
              </div>
            </button>

            {/* Fixed-height feedback line */}
            <div className="h-5 flex items-center overflow-hidden">
              <p className="text-xs font-bold text-pico-navy truncate">
                &gt; {feedback}
              </p>
            </div>

            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                handleCatchAttempt();
              }}
              className="pixel-btn w-full min-h-12 py-2.5 bg-pico-red text-pico-cream font-heading text-xs uppercase"
            >
              [CATCH! ({hits + 1}/{REQUIRED_HITS})]
            </button>
          </div>
        )}

        {/* Won Phase */}
        {phase === 'won' && (
          <div className="space-y-3">
            <div className="bg-pico-cream border-2 border-pico-navy p-3 text-xs sm:text-sm font-bold text-pico-navy">
              <p className="text-pico-green">
                &gt; {feedback}
              </p>
              <p className="mt-1 text-xs text-pico-gray font-normal">
                Missed days are frozen as a bridge (no +1 added). Finish 1 task today to keep advancing!
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="pixel-btn w-full min-h-11 py-2 bg-pico-green text-pico-cream font-heading text-[10px] uppercase"
            >
              [Awesome!]
            </button>
          </div>
        )}

        {/* Lost Phase */}
        {phase === 'lost' && (
          <div className="space-y-3">
            <div className="bg-pico-cream border-2 border-pico-navy p-3 text-xs sm:text-sm font-bold text-pico-navy">
              <p className="text-pico-red">&gt; {feedback}</p>
              <p className="mt-1 text-xs text-pico-gray font-normal">
                {saversLeft > 0
                  ? `You still have ${saversLeft} monthly ${saversLeft === 1 ? 'Saver' : 'Savers'} left if you want to try again!`
                  : 'You have 0 Savers left this month. Savers refill to 5/5 on the 1st!'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {saversLeft > 0 && (
                <button
                  type="button"
                  onClick={startRescueSession}
                  className="pixel-btn flex-1 min-h-11 py-2 bg-pico-orange text-pico-navy font-heading text-[9px] uppercase"
                >
                  [Retry (-1 Saver)]
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="pixel-btn flex-1 min-h-11 py-2 bg-pico-cream text-pico-navy font-heading text-[9px] uppercase"
              >
                [Close]
              </button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
