import { useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { calculateStreakSummary, type CatMood } from '../utils/streakUtils';
import {
  computeAchievements,
  getPinnedTrophyId,
  type TrophyId,
} from '../utils/achievementUtils';
import StreakRescueModal from './StreakRescueModal';
import LegacyStreakRestoreModal from './LegacyStreakRestoreModal';
import TrophyShelfModal, { PixelTrophyIcon } from './TrophyShelfModal';
import PixelCat, {
  CAT_BACKGROUNDS,
  CAT_BG_STORAGE_KEY,
  CAT_VARIANTS,
  CAT_VARIANT_STORAGE_KEY,
  CatSceneBackdrop,
  getSavedCatAccessories,
  getSavedCatBackground,
  getSavedCatVariant,
  saveCatAccessories,
  STARTER_ACCESSORIES,
  toggleAccessorySelection,
  TROPHY_ACCESSORIES,
  WEEKLY_ACCESSORIES,
  type CatAccessory,
  type CatBackground,
  type CatPatReaction,
  type CatVariant,
} from './PixelCat';

const CAT_NAME_STORAGE_KEY = 'pico_cat_name_v1';

const MOOD_BADGES: Record<CatMood, { label: string; bg: string }> = {
  happy: { label: 'HAPPY', bg: 'bg-pico-green text-pico-cream' },
  neutral: { label: 'ALERT', bg: 'bg-pico-blue text-pico-navy' },
  sleepy: { label: 'SLEEPY', bg: 'bg-pico-cream text-pico-navy' },
  sad: { label: 'SAD', bg: 'bg-pico-red text-pico-cream' },
};

/**
 * Rich PICO-8 Streak Companion Card with:
 * - Normal tap (1–4 pats): Headpat squish & happy bounce animation.
 * - Every 5th tap (`patCount % 5 === 0`): Special 360° Super Zoomies Backflip + confetti!
 * - `[Customize]` button: Lets existing users change their cat's Name, Coat Style, and Cosmetic anytime!
 */
export default function StreakPetCard() {
  const [isPetted, setIsPetted] = useState(false);
  const [isSuperCombo, setIsSuperCombo] = useState(false);
  const [patReaction, setPatReaction] = useState<CatPatReaction>('none');
  const [secretPhase, setSecretPhase] = useState<
    'idle' | 'vanishing' | 'gone' | 'returning'
  >('idle');
  const [, setPatCount] = useState(0);
  const resetTimerRef = useRef<number | null>(null);
  const spamTimestampsRef = useRef<number[]>([]);
  const secretTimersRef = useRef<number[]>([]);

  const [catName, setCatName] = useState<string>(() => {
    return localStorage.getItem(CAT_NAME_STORAGE_KEY) || 'MINGMING';
  });
  const [catVariant, setCatVariant] = useState<CatVariant>(() =>
    getSavedCatVariant(),
  );
  const [catAccessories, setCatAccessories] = useState<CatAccessory[]>(() =>
    getSavedCatAccessories(),
  );
  const [catBg, setCatBg] = useState<CatBackground>(() =>
    getSavedCatBackground(),
  );

  // Wardrobe & Rename Modal State for Existing Users
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [nameInput, setNameInput] = useState(catName);
  const [draftVariant, setDraftVariant] = useState<CatVariant>(catVariant);
  const [draftAccessories, setDraftAccessories] =
    useState<CatAccessory[]>(catAccessories);
  const [draftBg, setDraftBg] = useState<CatBackground>(catBg);
  const [isRescueOpen, setIsRescueOpen] = useState(false);
  const [isLegacyRestoreOpen, setIsLegacyRestoreOpen] = useState(false);
  const [isTrophiesOpen, setIsTrophiesOpen] = useState(false);
  const [pinnedTrophyId, setPinnedTrophyId] = useState<TrophyId | null>(() =>
    getPinnedTrophyId(),
  );
  const [, setStreakRevision] = useState(0);

  const allTasks = useLiveQuery(() => db.tasks.toArray(), []);
  const allSchedules = useLiveQuery(() => db.schedules.toArray(), []);
  const allSessions = useLiveQuery(() => db.sessions.toArray(), []);
  const allTransactions = useLiveQuery(() => db.transactions.toArray(), []);
  const summary = calculateStreakSummary(allTasks ?? []);
  const achievementData = computeAchievements({
    tasks: allTasks ?? [],
    schedules: allSchedules ?? [],
    sessions: allSessions ?? [],
    transactions: allTransactions ?? [],
    bestStreakCount: summary.bestStreakCount,
  });
  const pinnedTrophy =
    achievementData.trophies.find(
      (t) => t.id === pinnedTrophyId && t.unlocked,
    ) ?? null;

  function handlePetCat() {
    if (secretPhase !== 'idle') return;

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }

    // Track rapid taps within a 4-second window (10 rapid taps triggers the secret vanish + spin return)
    const nowMs = Date.now();
    const recentTaps = spamTimestampsRef.current.filter(
      (t) => nowMs - t < 4000,
    );
    recentTaps.push(nowMs);
    spamTimestampsRef.current = recentTaps;

    if (recentTaps.length >= 10) {
      spamTimestampsRef.current = [];
      setIsPetted(false);
      setIsSuperCombo(false);
      setSecretPhase('vanishing');

      const t1 = window.setTimeout(() => {
        setSecretPhase('gone');
      }, 420);

      const t2 = window.setTimeout(() => {
        setSecretPhase('returning');
      }, 2800);

      const t3 = window.setTimeout(() => {
        setSecretPhase('idle');
      }, 3650);

      secretTimersRef.current.forEach((id) => window.clearTimeout(id));
      secretTimersRef.current = [t1, t2, t3];
      return;
    }

    setIsPetted(false);
    setIsSuperCombo(false);
    setPatReaction('none');

    setPatCount((prev) => {
      const next = prev + 1;
      const mod = next % 5;
      const nextReaction: CatPatReaction =
        mod === 0
          ? 'super'
          : mod === 2
            ? 'wiggle'
            : mod === 3
              ? 'hop'
              : 'pat';

      window.requestAnimationFrame(() => {
        setPatReaction(nextReaction);
        if (nextReaction === 'super') {
          setIsSuperCombo(true);
        } else {
          setIsPetted(true);
        }
      });

      resetTimerRef.current = window.setTimeout(() => {
        setIsPetted(false);
        setIsSuperCombo(false);
        setPatReaction('none');
      }, nextReaction === 'super' ? 950 : 780);

      return next;
    });
  }

  function openCustomizeModal() {
    setNameInput(catName);
    setDraftVariant(catVariant);
    setDraftAccessories(catAccessories);
    setDraftBg(catBg);
    setIsCustomizing(true);
  }

  function handleSaveCustomization(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleaned = (nameInput.trim() || 'MINGMING').toUpperCase();
    localStorage.setItem(CAT_NAME_STORAGE_KEY, cleaned);
    localStorage.setItem(CAT_VARIANT_STORAGE_KEY, draftVariant);
    localStorage.setItem(CAT_BG_STORAGE_KEY, draftBg);
    saveCatAccessories(draftAccessories);

    setCatName(cleaned);
    setCatVariant(draftVariant);
    setCatAccessories(draftAccessories);
    setCatBg(draftBg);
    setIsCustomizing(false);
  }

  const badge = MOOD_BADGES[summary.mood];
  const questDone = summary.completedTodayCount > 0;

  return (
    <>
      {/* 8-Bit Timing Bar Streak Rescue Mini-Game (3 tries, 5 Savers/month) */}
      <StreakRescueModal
        isOpen={isRescueOpen}
        onClose={() => {
          setIsRescueOpen(false);
          setStreakRevision((v) => v + 1);
        }}
        onRescued={() => setStreakRevision((v) => v + 1)}
        missedGapDates={summary.missedGapDates}
        rescuableStreakCount={summary.rescuableStreakCount}
        catName={catName}
        catVariant={catVariant}
        catAccessories={catAccessories}
      />

      {/* One-Time Existing-User Legacy Streak Selector (1..Best Streak) */}
      <LegacyStreakRestoreModal
        isOpen={isLegacyRestoreOpen}
        onClose={() => setIsLegacyRestoreOpen(false)}
        onRestored={() => setStreakRevision((v) => v + 1)}
        bestStreakCount={summary.bestStreakCount}
        completedTodayCount={summary.completedTodayCount}
      />

      {/* Pixel Trophy Shelf & Achievements Modal */}
      <TrophyShelfModal
        isOpen={isTrophiesOpen}
        onClose={() => setIsTrophiesOpen(false)}
        trophies={achievementData.trophies}
        unlockedCount={achievementData.unlockedCount}
        totalCount={achievementData.totalCount}
        pinnedId={pinnedTrophyId}
        onPinChange={setPinnedTrophyId}
      />

      {/* Cat Wardrobe & Name Customizer Modal (For Existing Users) */}
      {isCustomizing &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Customize your streak cat"
            className="fixed inset-0 z-[9999] bg-pico-navy/80 p-3 flex items-center justify-center overflow-hidden touch-none"
          >
            <form
              onSubmit={handleSaveCustomization}
              className="w-full max-w-sm max-h-[90dvh] overflow-y-auto pixel-card-peach p-4 space-y-3 border-4 border-pico-navy"
            >
              <div className="flex items-center justify-between border-b-2 border-pico-navy pb-2">
                <span className="font-heading text-[10px] uppercase text-pico-navy">
                  // Cat Wardrobe
                </span>
                <button
                  type="button"
                  onClick={() => setIsCustomizing(false)}
                  className="pixel-btn px-2 py-0.5 bg-pico-red text-pico-cream font-heading text-[8px] uppercase"
                >
                  X
                </button>
              </div>

              {/* Live Preview Box with Selectable Scene Background */}
              <div className="relative overflow-hidden bg-pico-cream border-2 border-pico-navy p-3 flex flex-col items-center justify-center">
                <CatSceneBackdrop bg={draftBg} />
                <div className="relative z-10 flex flex-col items-center">
                  <PixelCat
                    mood="happy"
                    size="lg"
                    isPetted
                    variant={draftVariant}
                    accessories={draftAccessories}
                  />
                  <div className="mt-1 flex items-center gap-1.5 bg-pico-cream/90 border border-pico-navy px-1.5 py-0.5">
                    <span className="font-heading text-[9px] uppercase text-pico-navy">
                      {(nameInput.trim() || 'MINGMING').toUpperCase()}
                    </span>
                    <span className="bg-pico-orange border border-pico-navy px-1 py-0.5 font-heading text-[7px] uppercase text-pico-navy">
                      LV.{summary.level}
                    </span>
                  </div>
                  <span className="mt-1 bg-pico-cream/90 px-1.5 py-0.5 font-heading text-[7px] uppercase text-pico-navy">
                    {summary.level >= 6
                      ? 'MAX LEVEL // ALL WEEKLY COSMETICS UNLOCKED!'
                      : `BEST STREAK: ${summary.bestStreakCount}D // ${summary.daysToNextLevel}D TO LV.${summary.level + 1}`}
                  </span>
                </div>
              </div>

              {/* 0. Scene Background Selector */}
              <div>
                <span className="block font-heading text-[8px] uppercase text-pico-navy mb-1">
                  Background:
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {CAT_BACKGROUNDS.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setDraftBg(b.id)}
                      className={`pixel-btn py-1.5 font-heading text-[8px] uppercase ${
                        draftBg === b.id
                          ? 'bg-pico-green text-pico-cream'
                          : 'bg-pico-cream text-pico-navy'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 1. Cat Style / Fur Variant */}
              <div>
                <span className="block font-heading text-[8px] uppercase text-pico-navy mb-1">
                  Cat Style:
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {CAT_VARIANTS.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setDraftVariant(v.id)}
                      className={`pixel-btn py-1.5 font-heading text-[8px] uppercase ${
                        draftVariant === v.id
                          ? 'bg-pico-blue text-pico-navy'
                          : 'bg-pico-cream text-pico-navy'
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Cosmetics (Wear up to 2 at once) */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-heading text-[8px] uppercase text-pico-navy">
                    Cosmetics:
                  </span>
                  <span className="font-heading text-[7px] uppercase text-pico-gray">
                    Equipped {draftAccessories.length}/2
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {STARTER_ACCESSORIES.map((acc) => {
                    const isPicked =
                      acc.id === 'none'
                        ? draftAccessories.length === 0
                        : draftAccessories.includes(acc.id);
                    return (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() =>
                          setDraftAccessories((prev) =>
                            toggleAccessorySelection(prev, acc.id),
                          )
                        }
                        className={`pixel-btn py-1.5 font-heading text-[7px] sm:text-[8px] uppercase ${
                          isPicked
                            ? 'bg-pico-green text-pico-cream'
                            : 'bg-pico-cream text-pico-navy'
                        }`}
                      >
                        {acc.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Weekly Streak Level-Up Unlocks (5 Cosmetics) */}
              <div>
                <span className="block font-heading text-[8px] uppercase text-pico-navy mb-1">
                  Weekly Streak Unlocks:
                </span>
                <div className="grid grid-cols-5 gap-1">
                  {WEEKLY_ACCESSORIES.map((acc) => {
                    const isUnlocked = summary.bestStreakCount >= acc.unlockDays;
                    const isPicked = draftAccessories.includes(acc.id);
                    return (
                      <button
                        key={acc.id}
                        type="button"
                        disabled={!isUnlocked}
                        onClick={() => {
                          if (isUnlocked) {
                            setDraftAccessories((prev) =>
                              toggleAccessorySelection(prev, acc.id),
                            );
                          }
                        }}
                        title={
                          isUnlocked
                            ? `${acc.label} (Unlocked at ${acc.unlockDays}D)`
                            : `Reach a ${acc.unlockDays}-day streak to unlock ${acc.label}`
                        }
                        className={`pixel-btn py-1 px-0.5 flex flex-col items-center justify-center font-heading text-[6px] sm:text-[7px] uppercase ${
                          !isUnlocked
                            ? 'bg-pico-cream/50 text-pico-gray opacity-60 cursor-not-allowed'
                            : isPicked
                              ? 'bg-pico-green text-pico-cream'
                              : 'bg-pico-peach text-pico-navy'
                        }`}
                      >
                        <span className="truncate max-w-full">{acc.label}</span>
                        <span className="text-[6px] opacity-85">
                          {isUnlocked ? '★' : `${acc.unlockDays}D`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3b. Secret Trophy Milestone Cosmetics (5 / 10 / 15 Trophies) */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-heading text-[8px] uppercase text-pico-navy">
                    Trophy Milestone Rewards:
                  </span>
                  <span className="font-heading text-[7px] uppercase text-pico-gray">
                    ★ {achievementData.unlockedCount}/{achievementData.totalCount}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {TROPHY_ACCESSORIES.map((acc) => {
                    const req = acc.unlockTrophies ?? 5;
                    const isUnlocked = achievementData.unlockedCount >= req;
                    const isPicked = draftAccessories.includes(acc.id);
                    return (
                      <button
                        key={acc.id}
                        type="button"
                        disabled={!isUnlocked}
                        onClick={() => {
                          if (isUnlocked) {
                            setDraftAccessories((prev) =>
                              toggleAccessorySelection(prev, acc.id),
                            );
                          }
                        }}
                        title={
                          isUnlocked
                            ? `${acc.label} (Unlocked at ${req} Trophies)`
                            : `Earn ${req} trophies to unlock ${acc.label}`
                        }
                        className={`pixel-btn py-1 px-1 flex flex-col items-center justify-center font-heading text-[6px] sm:text-[7px] uppercase ${
                          !isUnlocked
                            ? 'bg-pico-cream/50 text-pico-gray opacity-60 cursor-not-allowed'
                            : isPicked
                              ? 'bg-pico-green text-pico-cream'
                              : 'bg-pico-orange text-pico-navy'
                        }`}
                      >
                        <span className="truncate max-w-full">{acc.label}</span>
                        <span className="text-[6px] opacity-85">
                          {isUnlocked ? '★' : `${req} Trophies`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Cat Name */}
              <div>
                <label
                  htmlFor="wardrobe-cat-name"
                  className="block font-heading text-[8px] uppercase text-pico-navy mb-1"
                >
                  Cat Name:
                </label>
                <input
                  id="wardrobe-cat-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  maxLength={14}
                  placeholder="Cat name..."
                  className="pixel-input w-full px-3 py-2 text-base text-pico-navy"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="submit"
                  className="pixel-btn flex-1 min-h-10 py-2 bg-pico-red text-pico-cream font-heading text-[9px] uppercase"
                >
                  [Save Look]
                </button>
                <button
                  type="button"
                  onClick={() => setIsCustomizing(false)}
                  className="pixel-btn min-h-10 px-3 py-2 bg-pico-cream text-pico-navy font-heading text-[9px] uppercase"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>,
          document.body,
        )}

      <section
        aria-label="Streak companion pet"
        className="pixel-card-peach p-3.5 sm:p-4 space-y-3"
      >
        {/* Top Console Strip: Cat Name + [Style] + Mood + Streak Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-pico-navy pb-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-heading text-[10px] sm:text-xs uppercase text-pico-navy">
              {catName}
            </span>
            <button
              type="button"
              onClick={openCustomizeModal}
              className="border-2 border-pico-navy bg-pico-cream hover:bg-pico-blue px-1.5 py-0.5 font-heading text-[8px] uppercase text-pico-navy cursor-pointer"
            >
              [Style]
            </button>
            <button
              type="button"
              onClick={() => setIsTrophiesOpen(true)}
              title="Open Pixel Trophy Shelf"
              className="border-2 border-pico-navy bg-pico-cream hover:bg-pico-orange px-1.5 py-0.5 font-heading text-[8px] uppercase text-pico-navy cursor-pointer tabular-nums"
            >
              [★ {achievementData.unlockedCount}/{achievementData.totalCount}]
            </button>
            <span
              className={`border border-pico-navy px-1.5 py-0.5 font-heading text-[8px] uppercase ${badge.bg}`}
            >
              {badge.label}
            </span>
            {pinnedTrophy && (
              <button
                type="button"
                onClick={() => setIsTrophiesOpen(true)}
                title={`Pinned Trophy: ${pinnedTrophy.name}`}
                className="inline-flex items-center gap-1 border-2 border-pico-navy bg-pico-cream px-1.5 py-0.5 font-heading text-[7px] uppercase text-pico-navy cursor-pointer"
              >
                <PixelTrophyIcon
                  unlocked
                  color={pinnedTrophy.accentColor}
                  className="w-3 h-3"
                />
                <span>{pinnedTrophy.titleReward}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span
              title="Monthly Streak Savers (resets to 5/5 on the 1st)"
              className="bg-pico-blue border-2 border-pico-navy text-pico-navy px-1.5 py-0.5 font-heading text-[7px] sm:text-[8px] uppercase tabular-nums"
            >
              Savers:{summary.saversRemaining}/{summary.saversLimit}
            </span>
            <span className="bg-pico-orange border-2 border-pico-navy text-pico-navy px-1.5 py-0.5 font-heading text-[8px] uppercase tabular-nums">
              LV.{summary.level}
            </span>
            <div className="bg-pico-navy text-pico-cream px-2 py-0.5 font-heading text-[9px] uppercase tabular-nums">
              Streak: {summary.streakCount}D
            </div>
          </div>
        </div>

        {/* Streak Saver Rescue / One-Time Legacy Restore Action Bar */}
        {(summary.canRescueStreak || summary.canLegacyRestore) && (
          <div className="flex flex-wrap items-center justify-between gap-2 bg-pico-cream border-2 border-pico-navy px-2.5 py-1.5">
            {summary.canRescueStreak ? (
              <>
                <span className="font-heading text-[7px] sm:text-[8px] uppercase text-pico-navy">
                  Missed {summary.missedGapDates.length}d — Rescue {summary.rescuableStreakCount}D Streak?
                </span>
                <button
                  type="button"
                  onClick={() => setIsRescueOpen(true)}
                  className="pixel-btn min-h-8 px-2.5 py-1 bg-pico-green text-pico-cream font-heading text-[8px] uppercase shrink-0"
                >
                  [Save Streak]
                </button>
              </>
            ) : (
              <>
                <span className="font-heading text-[7px] sm:text-[8px] uppercase text-pico-navy">
                  Lost your old streak before Savers? (1× Restore)
                </span>
                <button
                  type="button"
                  onClick={() => setIsLegacyRestoreOpen(true)}
                  className="pixel-btn min-h-8 px-2.5 py-1 bg-pico-orange text-pico-navy font-heading text-[8px] uppercase shrink-0"
                >
                  [Restore Streak]
                </button>
              </>
            )}
          </div>
        )}

        {/* Main Side-by-Side Companion Body */}
        <div className="flex items-stretch gap-3">
          {/* Framed Pixel Cat Portrait Box */}
          <button
            type="button"
            onClick={handlePetCat}
            aria-label={`Pet ${catName}`}
            className="relative pixel-btn bg-pico-cream px-2.5 py-2 shrink-0 flex flex-col items-center justify-center group overflow-hidden"
          >
            <CatSceneBackdrop bg={catBg} />
            <div className="relative z-10 flex flex-col items-center">
              <PixelCat
                mood={summary.mood}
                size="md"
                isPetted={isPetted}
                isSuperCombo={isSuperCombo}
                patReaction={patReaction}
                secretPhase={secretPhase}
                variant={catVariant}
                accessories={catAccessories}
              />
              <span className="mt-1 px-1 bg-pico-cream/85 font-heading text-[7px] uppercase text-pico-navy">
                [Pet]
              </span>
            </div>
          </button>

          {/* Right: Speech Bubble & Daily Quest Progress Bar */}
          <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
            <div className="bg-pico-cream border-2 border-pico-navy p-2.5 shadow-[2px_2px_0px_#1D2B53] flex-1 flex items-center">
              <p className="text-sm sm:text-base font-bold text-pico-navy leading-snug">
                &ldquo;
                {secretPhase === 'vanishing' || secretPhase === 'gone'
                  ? `*POOF!* ${catName} zoomed away from too many pats...`
                  : secretPhase === 'returning'
                    ? `*WHEEEEE!!* ${catName} spun right back in!`
                    : isSuperCombo
                      ? `*SUPER ZOOMIES!!* ${catName} did a 5-pat backflip!`
                      : patReaction === 'wiggle'
                        ? `*WIGGLE PURR!* ${catName} is doing a happy shimmy!`
                        : patReaction === 'hop'
                          ? `*BOING! BOING!* ${catName} hopped with joy!`
                          : isPetted
                            ? `Purrrr! ${catName} loves the headpats!`
                            : summary.statusMessage}
                &rdquo;
              </p>
            </div>

            {/* 8-Bit Daily Quest Progress Bar */}
            <div className="flex items-center justify-between gap-2">
              <span className="font-heading text-[8px] uppercase text-pico-navy shrink-0">
                Daily Quest:
              </span>
              <div className="flex-1 h-3 bg-pico-cream border-2 border-pico-navy p-0.5">
                <div
                  className={`h-full transition-all duration-300 ${
                    questDone ? 'w-full bg-pico-green' : 'w-0'
                  }`}
                />
              </div>
              <span className="font-heading text-[8px] uppercase text-pico-navy shrink-0 tabular-nums">
                {questDone ? 'DONE!' : '0/1'}
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
