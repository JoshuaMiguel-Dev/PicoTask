import type { Task } from '../types/task';
import type { CalendarSchedule } from '../types/schedule';
import type { FocusSession } from '../types/session';
import type { FinanceEntry } from '../types/finance';
import { loadSavedNotes } from '../components/PixelNotepad';

export type TrophyCategory = 'tasks' | 'focus' | 'life' | 'arcade';

export type TrophyId =
  | 'first_task'
  | 'task_10'
  | 'task_30'
  | 'streak_7'
  | 'streak_30'
  | 'focus_1'
  | 'focus_60m'
  | 'focus_300m'
  | 'note_1'
  | 'note_5'
  | 'sched_3'
  | 'cash_5'
  | 'whack_15'
  | 'dash_150'
  | 'fish_20'
  | 'tower_10';

export interface TrophyDefinition {
  id: TrophyId;
  name: string;
  titleReward: string;
  description: string;
  category: TrophyCategory;
  target: number;
  unit: string;
  accentColor: string;
}

export interface TrophyProgress extends TrophyDefinition {
  current: number;
  unlocked: boolean;
  pct: number;
}

export interface AchievementStatsInput {
  tasks: Task[];
  schedules: CalendarSchedule[];
  sessions: FocusSession[];
  transactions: FinanceEntry[];
  bestStreakCount: number;
}

const PINNED_TROPHY_STORAGE_KEY = 'pico_pinned_trophy_v1';

export const TROPHY_DEFINITIONS: TrophyDefinition[] = [
  // Tasks & Streaks
  {
    id: 'first_task',
    name: 'First Step',
    titleReward: 'ROOKIE',
    description: 'Complete your first task',
    category: 'tasks',
    target: 1,
    unit: 'task',
    accentColor: '#008751',
  },
  {
    id: 'task_10',
    name: 'Task Crusher',
    titleReward: 'DOER',
    description: 'Complete 10 total tasks',
    category: 'tasks',
    target: 10,
    unit: 'tasks',
    accentColor: '#29ADFF',
  },
  {
    id: 'task_30',
    name: 'Deadline Boss',
    titleReward: 'BOSS',
    description: 'Complete 30 total tasks',
    category: 'tasks',
    target: 30,
    unit: 'tasks',
    accentColor: '#FF004D',
  },
  {
    id: 'streak_7',
    name: 'Week Warrior',
    titleReward: 'STEADY',
    description: 'Reach a 7-day best streak',
    category: 'tasks',
    target: 7,
    unit: 'days',
    accentColor: '#FFA300',
  },
  {
    id: 'streak_30',
    name: 'Unstoppable',
    titleReward: 'LEGEND',
    description: 'Reach a 30-day best streak',
    category: 'tasks',
    target: 30,
    unit: 'days',
    accentColor: '#FFEC27',
  },
  // Focus Clock
  {
    id: 'focus_1',
    name: 'Locked In',
    titleReward: 'FOCUSED',
    description: 'Save 1 Focus Timer session',
    category: 'focus',
    target: 1,
    unit: 'session',
    accentColor: '#29ADFF',
  },
  {
    id: 'focus_60m',
    name: 'Deep Work',
    titleReward: 'SCHOLAR',
    description: 'Log 60 total focus minutes',
    category: 'focus',
    target: 60,
    unit: 'min',
    accentColor: '#008751',
  },
  {
    id: 'focus_300m',
    name: 'Time Lord',
    titleReward: 'SAGE',
    description: 'Log 300 total focus minutes (5h)',
    category: 'focus',
    target: 300,
    unit: 'min',
    accentColor: '#FFA300',
  },
  // Life: Notepad, Calendar & Cash
  {
    id: 'note_1',
    name: 'Pixel Scribe',
    titleReward: 'SCRIBE',
    description: 'Save 1 note in Pixel Notepad',
    category: 'life',
    target: 1,
    unit: 'note',
    accentColor: '#29ADFF',
  },
  {
    id: 'note_5',
    name: 'Archivist',
    titleReward: 'AUTHOR',
    description: 'Save 5 notes in Pixel Notepad',
    category: 'life',
    target: 5,
    unit: 'notes',
    accentColor: '#008751',
  },
  {
    id: 'sched_3',
    name: 'Planner Pro',
    titleReward: 'PLANNER',
    description: 'Create 3 Calendar schedules',
    category: 'life',
    target: 3,
    unit: 'events',
    accentColor: '#FFA300',
  },
  {
    id: 'cash_5',
    name: 'Penny Wise',
    titleReward: 'TYCOON',
    description: 'Log 5 entries in Cash tracker',
    category: 'life',
    target: 5,
    unit: 'logs',
    accentColor: '#008751',
  },
  // Arcade High Scores
  {
    id: 'whack_15',
    name: 'Fast Paws',
    titleReward: 'ACE',
    description: 'Score 15+ in Whack-a-Cat',
    category: 'arcade',
    target: 15,
    unit: 'pts',
    accentColor: '#FF004D',
  },
  {
    id: 'dash_150',
    name: 'Street Dasher',
    titleReward: 'SPRINTER',
    description: 'Score 150+ in Cat Dash',
    category: 'arcade',
    target: 150,
    unit: 'pts',
    accentColor: '#29ADFF',
  },
  {
    id: 'fish_20',
    name: 'Master Angler',
    titleReward: 'ANGLER',
    description: 'Score 20+ in Fish Catch',
    category: 'arcade',
    target: 20,
    unit: 'pts',
    accentColor: '#FFA300',
  },
  {
    id: 'tower_10',
    name: 'Sky Builder',
    titleReward: 'BUILDER',
    description: 'Stack 10+ in Cat Tower',
    category: 'arcade',
    target: 10,
    unit: 'floors',
    accentColor: '#008751',
  },
];

function readNumericStorage(key: string): number {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function getPinnedTrophyId(): TrophyId | null {
  try {
    const raw = localStorage.getItem(PINNED_TROPHY_STORAGE_KEY);
    if (raw && TROPHY_DEFINITIONS.some((t) => t.id === raw)) {
      return raw as TrophyId;
    }
  } catch {
    // Ignore
  }
  return null;
}

export function savePinnedTrophyId(id: TrophyId | null): void {
  try {
    if (id === null) {
      localStorage.removeItem(PINNED_TROPHY_STORAGE_KEY);
    } else {
      localStorage.setItem(PINNED_TROPHY_STORAGE_KEY, id);
    }
  } catch {
    // Ignore
  }
}

export function computeAchievements(input: AchievementStatsInput): {
  trophies: TrophyProgress[];
  unlockedCount: number;
  totalCount: number;
} {
  const completedTasks = input.tasks.filter((t) => t.completed).length;
  const totalFocusMinutes = Math.floor(
    input.sessions.reduce((sum, s) => sum + (s.durationSeconds || 0), 0) / 60,
  );
  const notesCount = loadSavedNotes().length;
  const whackBest = readNumericStorage('pico_whack_best_v1');
  const dashBest = readNumericStorage('pico_runner_best_v1');
  const fishBest = readNumericStorage('pico_fish_best_v1');
  const towerBest = readNumericStorage('pico_tower_best_v1');

  const valueById: Record<TrophyId, number> = {
    first_task: completedTasks,
    task_10: completedTasks,
    task_30: completedTasks,
    streak_7: input.bestStreakCount,
    streak_30: input.bestStreakCount,
    focus_1: input.sessions.length,
    focus_60m: totalFocusMinutes,
    focus_300m: totalFocusMinutes,
    note_1: notesCount,
    note_5: notesCount,
    sched_3: input.schedules.length,
    cash_5: input.transactions.length,
    whack_15: whackBest,
    dash_150: dashBest,
    fish_20: fishBest,
    tower_10: towerBest,
  };

  const trophies: TrophyProgress[] = TROPHY_DEFINITIONS.map((def) => {
    const current = valueById[def.id] ?? 0;
    const unlocked = current >= def.target;
    const pct = Math.min(100, Math.round((current / def.target) * 100));
    return {
      ...def,
      current,
      unlocked,
      pct,
    };
  });

  const unlockedCount = trophies.filter((t) => t.unlocked).length;
  return {
    trophies,
    unlockedCount,
    totalCount: trophies.length,
  };
}
