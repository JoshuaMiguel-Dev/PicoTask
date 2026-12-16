import {
  addDays,
  differenceInCalendarDays,
  format,
  parseISO,
  subDays,
} from 'date-fns';
import type { Task } from '../types/task';
import { getTaskUrgency } from './dateUtils';

export type CatMood = 'happy' | 'neutral' | 'sleepy' | 'sad';

export const MONTHLY_STREAK_SAVERS_LIMIT = 5;
export const MAX_RESCUABLE_MISSED_DAYS = 3;

const STREAK_DATES_STORAGE_KEY = 'pico_active_streak_dates_v1';
const STREAK_FROZEN_DATES_STORAGE_KEY = 'pico_frozen_streak_dates_v1';
const STREAK_SAVER_USAGE_STORAGE_KEY = 'pico_streak_saver_usage_v1';
const BEST_STREAK_STORAGE_KEY = 'pico_best_streak_v1';
const LEGACY_RESTORE_STATUS_KEY = 'pico_legacy_restore_status_v1';
const ONBOARDED_KEY = 'pico_onboarded_v1';
const CAT_NAME_STORAGE_KEY = 'pico_cat_name_v1';

export type LegacyRestoreStatus = 'ineligible' | 'claimed' | 'dismissed';

export interface MonthlySaverStatus {
  monthKey: string;
  used: number;
  remaining: number;
  limit: number;
}

export interface StreakSummary {
  /** Number of active days in the current consecutive run (frozen days bridge gaps without adding +1) */
  streakCount: number;
  /** Highest consecutive-day streak ever achieved (used for cat level & weekly cosmetic unlocks) */
  bestStreakCount: number;
  /** Cat level (LV.1 at 0-6D, +1 per week up to LV.6 at 35D+) */
  level: number;
  /** Days remaining until the next weekly level-up (0 when maxed at LV.6) */
  daysToNextLevel: number;
  /** Most recent "YYYY-MM-DD" date when the user completed a task, or null */
  lastActiveDate: string | null;
  /** How many tasks were completed today */
  completedTodayCount: number;
  /** Whether the user lost a previous streak (missed yesterday and not bridged by a freeze) */
  streakBroken: boolean;
  /** Monthly Streak Savers left this calendar month (resets to 5/5 on the 1st) */
  saversRemaining: number;
  /** Monthly Streak Saver cap (5) */
  saversLimit: number;
  /** Missed "YYYY-MM-DD" dates (1..3 days) eligible to be frozen/bridged via the Rescue Mini-Game */
  missedGapDates: string[];
  /** Length of the prior active streak that will be restored if the gap is rescued */
  rescuableStreakCount: number;
  /** True when the user has a 1..3 day missed gap and at least 1 monthly Saver remaining */
  canRescueStreak: boolean;
  /** True ONLY for existing users (onboarded before this feature) with a broken past streak */
  canLegacyRestore: boolean;
  /** Derived mood of the pixel cat */
  mood: CatMood;
  /** Short status line spoken by the cat */
  statusMessage: string;
}

/**
 * Loads the persisted set of "YYYY-MM-DD" dates on which the user completed at least one task.
 */
export function getPersistedActiveDates(): string[] {
  try {
    const raw = localStorage.getItem(STREAK_DATES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Records a "YYYY-MM-DD" date as an active streak day.
 */
export function recordActiveStreakDate(date: Date = new Date()): void {
  const dayKey = format(date, 'yyyy-MM-dd');
  const existing = new Set(getPersistedActiveDates());
  existing.add(dayKey);
  try {
    localStorage.setItem(
      STREAK_DATES_STORAGE_KEY,
      JSON.stringify(Array.from(existing).sort()),
    );
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Loads persisted frozen/bridged "YYYY-MM-DD" dates saved via Streak Saver.
 */
export function getPersistedFrozenDates(): string[] {
  try {
    const raw = localStorage.getItem(STREAK_FROZEN_DATES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Persists newly frozen/bridged missed dates (Duolingo-style: preserves streak without adding +1).
 */
export function addFrozenStreakDates(dateKeys: string[]): void {
  if (dateKeys.length === 0) return;
  const existing = new Set(getPersistedFrozenDates());
  for (const key of dateKeys) {
    existing.add(key);
  }
  try {
    localStorage.setItem(
      STREAK_FROZEN_DATES_STORAGE_KEY,
      JSON.stringify(Array.from(existing).sort()),
    );
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Returns the user's Streak Saver allowance for the current calendar month (5 per month).
 * Automatically resets to 5/5 on the 1st of every calendar month.
 */
export function getMonthlySaverStatus(now: Date = new Date()): MonthlySaverStatus {
  const monthKey = format(now, 'yyyy-MM');
  let used = 0;
  try {
    const raw = localStorage.getItem(STREAK_SAVER_USAGE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { monthKey?: string; used?: number };
      if (parsed.monthKey === monthKey && typeof parsed.used === 'number') {
        used = Math.max(0, Math.min(MONTHLY_STREAK_SAVERS_LIMIT, Math.floor(parsed.used)));
      }
    }
  } catch {
    used = 0;
  }

  return {
    monthKey,
    used,
    remaining: Math.max(0, MONTHLY_STREAK_SAVERS_LIMIT - used),
    limit: MONTHLY_STREAK_SAVERS_LIMIT,
  };
}

/**
 * Consumes 1 monthly Streak Saver charge for a rescue attempt (win or lose after 3 tries).
 */
export function consumeMonthlyStreakSaver(now: Date = new Date()): boolean {
  const status = getMonthlySaverStatus(now);
  if (status.remaining <= 0) return false;
  try {
    localStorage.setItem(
      STREAK_SAVER_USAGE_STORAGE_KEY,
      JSON.stringify({
        monthKey: status.monthKey,
        used: status.used + 1,
      }),
    );
    return true;
  } catch {
    return false;
  }
}

/**
 * Marks the one-time existing-user legacy streak restore status.
 * Called with `'ineligible'` during first-time setup so new users never see it.
 */
export function markLegacyRestoreStatus(status: LegacyRestoreStatus): void {
  try {
    localStorage.setItem(LEGACY_RESTORE_STATUS_KEY, status);
  } catch {
    // Ignore storage quota errors
  }
}

export function getLegacyRestoreStatus(): LegacyRestoreStatus | null {
  try {
    const val = localStorage.getItem(LEGACY_RESTORE_STATUS_KEY);
    if (val === 'ineligible' || val === 'claimed' || val === 'dismissed') {
      return val;
    }
  } catch {
    // Ignore
  }
  return null;
}

/**
 * One-time Streak Restore eligibility:
 * Strictly existing users (already onboarded before this update) whose current streak
 * is lower than their saved Best Streak and who haven't claimed/dismissed it yet.
 */
export function isEligibleForLegacyRestore(
  bestStreakCount: number,
  currentStreakCount: number,
): boolean {
  if (bestStreakCount < 1 || currentStreakCount >= bestStreakCount) return false;
  if (getLegacyRestoreStatus() !== null) return false;
  try {
    const isExistingUser = Boolean(
      localStorage.getItem(ONBOARDED_KEY) ||
        localStorage.getItem(CAT_NAME_STORAGE_KEY),
    );
    return isExistingUser;
  } catch {
    return false;
  }
}

/**
 * Restores a one-time legacy streak for an existing user, strictly capped to `1..bestStreakCount`.
 * Writes consecutive active dates ending yesterday (or today if already completed a task today)
 * and permanently marks the one-time restore as claimed.
 */
export function applyLegacyStreakRestore(
  requestedDays: number,
  bestStreakCount: number,
  completedTodayCount: number,
  now: Date = new Date(),
): number {
  const safeDays = Math.max(1, Math.min(bestStreakCount, Math.floor(requestedDays)));
  const existing = new Set(getPersistedActiveDates());
  const anchorDate = completedTodayCount > 0 ? now : subDays(now, 1);

  for (let i = 0; i < safeDays; i++) {
    existing.add(format(subDays(anchorDate, i), 'yyyy-MM-dd'));
  }

  try {
    localStorage.setItem(
      STREAK_DATES_STORAGE_KEY,
      JSON.stringify(Array.from(existing).sort()),
    );
  } catch {
    // Ignore storage quota errors
  }

  markLegacyRestoreStatus('claimed');
  return safeDays;
}

/**
 * Counts how many active days belong to the consecutive (active + frozen bridged) run ending on `endDate`.
 */
function countBridgedRunEndingAt(
  endDate: Date,
  activeDatesSet: Set<string>,
  frozenDatesSet: Set<string>,
): { activeCount: number; startDate: Date } {
  let activeCount = 0;
  let cursor = endDate;
  let startDate = endDate;

  while (true) {
    const key = format(cursor, 'yyyy-MM-dd');
    const isActive = activeDatesSet.has(key);
    const isFrozen = frozenDatesSet.has(key);
    if (!isActive && !isFrozen) break;
    if (isActive) activeCount += 1;
    startDate = cursor;
    cursor = subDays(cursor, 1);
  }

  return { activeCount, startDate };
}

/**
 * Computes the user's current streak, monthly savers, rescuable missed gaps,
 * one-time legacy restore eligibility, and the cat's mood.
 */
export function calculateStreakSummary(
  tasks: Task[],
  now: Date = new Date(),
): StreakSummary {
  const todayStr = format(now, 'yyyy-MM-dd');
  const yesterdayStr = format(subDays(now, 1), 'yyyy-MM-dd');

  const activeDatesSet = new Set<string>(getPersistedActiveDates());
  const frozenDatesSet = new Set<string>(getPersistedFrozenDates());
  let completedTodayCount = 0;

  for (const task of tasks) {
    if (task.completed && task.completedAt) {
      const parsed = parseISO(task.completedAt);
      if (!Number.isNaN(parsed.getTime())) {
        const dateKey = format(parsed, 'yyyy-MM-dd');
        activeDatesSet.add(dateKey);
        if (dateKey === todayStr) {
          completedTodayCount += 1;
        }
      }
    }
  }

  const sortedActiveDesc = Array.from(activeDatesSet).sort().reverse();
  const lastActiveDate = sortedActiveDesc[0] ?? null;

  // Compute longest historical run (active days bridged by frozen days; frozen days add 0)
  const combinedDatesAsc = Array.from(
    new Set([...activeDatesSet, ...frozenDatesSet]),
  ).sort();
  let longestRun = 0;
  let currentRun = 0;
  let prevDate: Date | null = null;
  for (const dateStr of combinedDatesAsc) {
    const parsed = parseISO(dateStr);
    if (Number.isNaN(parsed.getTime())) continue;
    const isActive = activeDatesSet.has(dateStr);
    if (prevDate && differenceInCalendarDays(parsed, prevDate) === 1) {
      if (isActive) currentRun += 1;
    } else {
      currentRun = isActive ? 1 : 0;
    }
    if (currentRun > longestRun) longestRun = currentRun;
    prevDate = parsed;
  }

  // Current streak count: start from today (if active) or yesterday (if active OR frozen)
  let streakCount = 0;
  let currentRunStart: Date | null = null;

  if (activeDatesSet.has(todayStr)) {
    const res = countBridgedRunEndingAt(now, activeDatesSet, frozenDatesSet);
    streakCount = res.activeCount;
    currentRunStart = res.startDate;
  } else if (activeDatesSet.has(yesterdayStr) || frozenDatesSet.has(yesterdayStr)) {
    const res = countBridgedRunEndingAt(
      subDays(now, 1),
      activeDatesSet,
      frozenDatesSet,
    );
    streakCount = res.activeCount;
    currentRunStart = res.startDate;
  }

  // Persist Best Streak
  let savedBest = 0;
  try {
    const rawBest = localStorage.getItem(BEST_STREAK_STORAGE_KEY);
    savedBest = rawBest ? Math.max(0, Number.parseInt(rawBest, 10) || 0) : 0;
  } catch {
    savedBest = 0;
  }
  const bestStreakCount = Math.max(savedBest, longestRun, streakCount);
  if (bestStreakCount > savedBest) {
    try {
      localStorage.setItem(BEST_STREAK_STORAGE_KEY, String(bestStreakCount));
    } catch {
      // Ignore storage errors
    }
  }

  const level = Math.min(6, Math.floor(bestStreakCount / 7) + 1);
  const daysToNextLevel = level >= 6 ? 0 : level * 7 - bestStreakCount;

  // Check if there is a rescuable 1..3 missed-day gap right before today (or before today's fresh run)
  let missedGapDates: string[] = [];
  let rescuableStreakCount = 0;

  if (streakCount === 0 && lastActiveDate !== null) {
    const lastActiveParsed = parseISO(lastActiveDate);
    const gapDays = differenceInCalendarDays(now, lastActiveParsed) - 1;
    if (gapDays >= 1 && gapDays <= MAX_RESCUABLE_MISSED_DAYS) {
      const prior = countBridgedRunEndingAt(
        lastActiveParsed,
        activeDatesSet,
        frozenDatesSet,
      );
      if (prior.activeCount > 0) {
        rescuableStreakCount = prior.activeCount;
        missedGapDates = Array.from({ length: gapDays }, (_, i) =>
          format(addDays(lastActiveParsed, i + 1), 'yyyy-MM-dd'),
        );
      }
    }
  } else if (
    streakCount === 1 &&
    completedTodayCount > 0 &&
    currentRunStart !== null
  ) {
    // Edge case: user completed 1 task today BEFORE noticing they missed 1..3 days before today!
    const priorActiveStr = sortedActiveDesc.find((d) => d < todayStr) ?? null;
    if (priorActiveStr) {
      const priorParsed = parseISO(priorActiveStr);
      const gapDays = differenceInCalendarDays(now, priorParsed) - 1;
      if (gapDays >= 1 && gapDays <= MAX_RESCUABLE_MISSED_DAYS) {
        const prior = countBridgedRunEndingAt(
          priorParsed,
          activeDatesSet,
          frozenDatesSet,
        );
        if (prior.activeCount > 0) {
          rescuableStreakCount = prior.activeCount + 1;
          missedGapDates = Array.from({ length: gapDays }, (_, i) =>
            format(addDays(priorParsed, i + 1), 'yyyy-MM-dd'),
          );
        }
      }
    }
  }

  const saverStatus = getMonthlySaverStatus(now);
  const canRescueStreak =
    missedGapDates.length >= 1 &&
    missedGapDates.length <= MAX_RESCUABLE_MISSED_DAYS &&
    rescuableStreakCount > 0 &&
    saverStatus.remaining > 0;

  const streakBroken =
    lastActiveDate !== null &&
    streakCount === 0 &&
    differenceInCalendarDays(now, parseISO(lastActiveDate)) > 1;

  const canLegacyRestore = isEligibleForLegacyRestore(
    bestStreakCount,
    streakCount,
  );

  // Check if there are any overdue tasks right now
  const overdueCount = tasks.filter(
    (t) => !t.completed && getTaskUrgency(t, now) === 'overdue',
  ).length;

  // Determine the Cat's 4 Moods: 'happy' | 'neutral' | 'sleepy' | 'sad'
  let mood: CatMood = 'sleepy';
  let statusMessage =
    streakCount >= 1
      ? `Zzz... ${streakCount}-day streak! Finish 1 task today to wake me & keep it going.`
      : 'Zzz... Complete 1 task today to wake me & start a streak!';

  if (completedTodayCount > 0 && overdueCount === 0) {
    mood = 'happy';
    statusMessage = canRescueStreak
      ? `Nice! Tap [Save] to bridge your missed ${missedGapDates.length}d & reach ${rescuableStreakCount}D!`
      : streakCount > 1
        ? `Purr! ${streakCount}-day streak locked in today!`
        : 'Purr! You completed a task today—streak started!';
  } else if (completedTodayCount > 0 && overdueCount > 0) {
    mood = 'neutral';
    statusMessage = 'Nice progress today! Clear the overdue task to make me purr.';
  } else if (overdueCount > 0 || streakBroken) {
    mood = 'sad';
    statusMessage =
      overdueCount > 0
        ? `Mrow... ${overdueCount} overdue ${overdueCount === 1 ? 'task needs' : 'tasks need'} your attention!`
        : canRescueStreak
          ? `Meow... missed ${missedGapDates.length}d! Tap [Save] to rescue your ${rescuableStreakCount}D streak!`
          : 'Meow... our streak reset! Complete 1 task to cheer me up.';
  }

  return {
    streakCount,
    bestStreakCount,
    level,
    daysToNextLevel,
    lastActiveDate,
    completedTodayCount,
    streakBroken,
    saversRemaining: saverStatus.remaining,
    saversLimit: saverStatus.limit,
    missedGapDates,
    rescuableStreakCount,
    canRescueStreak,
    canLegacyRestore,
    mood,
    statusMessage,
  };
}
