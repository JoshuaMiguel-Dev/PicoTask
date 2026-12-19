export type ConsoleThemeId =
  | 'classic'
  | 'midnight'
  | 'gameboy'
  | 'sakura'
  | 'winter'
  | 'espresso';

export interface ConsoleThemeInfo {
  id: ConsoleThemeId;
  label: string;
  swatchBg: string;
  swatchPanel: string;
  swatchInk: string;
  themeColor: string;
}

export const CONSOLE_THEME_STORAGE_KEY = 'pico_console_theme_v1';

export const CONSOLE_THEMES: ConsoleThemeInfo[] = [
  {
    id: 'classic',
    label: 'Classic',
    swatchBg: '#FFF1E8',
    swatchPanel: '#FFCCAA',
    swatchInk: '#1D2B53',
    themeColor: '#FFCCAA',
  },
  {
    id: 'midnight',
    label: 'Midnight',
    swatchBg: '#172033',
    swatchPanel: '#222F4B',
    swatchInk: '#EDE4D3',
    themeColor: '#172033',
  },
  {
    id: 'gameboy',
    label: 'Game Boy',
    swatchBg: '#E0F8D0',
    swatchPanel: '#88C070',
    swatchInk: '#081820',
    themeColor: '#88C070',
  },
  {
    id: 'sakura',
    label: 'Sakura',
    swatchBg: '#FFF0F5',
    swatchPanel: '#FFD1E3',
    swatchInk: '#3D1635',
    themeColor: '#FFD1E3',
  },
  {
    id: 'winter',
    label: 'Winter',
    swatchBg: '#F0F8FF',
    swatchPanel: '#CBE6FF',
    swatchInk: '#102A43',
    themeColor: '#CBE6FF',
  },
  {
    id: 'espresso',
    label: 'Espresso',
    swatchBg: '#231A16',
    swatchPanel: '#362822',
    swatchInk: '#F5E6D3',
    themeColor: '#231A16',
  },
];

export function getSavedConsoleTheme(): ConsoleThemeId {
  try {
    const val = localStorage.getItem(CONSOLE_THEME_STORAGE_KEY);
    if (val && CONSOLE_THEMES.some((t) => t.id === val)) {
      return val as ConsoleThemeId;
    }
  } catch {
    // Ignore storage errors
  }
  return 'classic';
}

export function applyConsoleTheme(themeId: ConsoleThemeId): void {
  const info = CONSOLE_THEMES.find((t) => t.id === themeId) ?? CONSOLE_THEMES[0];
  if (info.id === 'classic') {
    document.documentElement.removeAttribute('data-console-theme');
  } else {
    document.documentElement.setAttribute('data-console-theme', info.id);
  }

  try {
    localStorage.setItem(CONSOLE_THEME_STORAGE_KEY, info.id);
  } catch {
    // Ignore storage errors
  }

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', info.themeColor);
  }
}
