import type { CSSProperties } from 'react';

export const SNOWFALL_STORAGE_KEY = 'pico_snowfall_enabled_v1';

export function getSavedSnowfallEnabled(): boolean {
  try {
    const val = localStorage.getItem(SNOWFALL_STORAGE_KEY);
    if (val === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

interface SnowflakeSpec {
  id: number;
  leftPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  driftPx: number;
  opacity: number;
  isPlus: boolean;
}

// Deterministic 8-bit pixel snowflakes (mix of crisp squares & pixel `+` crystals)
const SNOWFLAKES: SnowflakeSpec[] = Array.from({ length: 34 }, (_, i) => {
  const leftPct = ((i * 29 + 7) % 98) + 1;
  const isPlus = i % 3 === 0;
  const sizePx = isPlus ? 9 : i % 2 === 0 ? 6 : 4;
  const durationSec = 7.5 + ((i * 17) % 10) * 0.85;
  const delaySec = -((i * 1.13) % durationSec);
  const driftPx = ((i % 2 === 0 ? 1 : -1) * (14 + ((i * 7) % 24)));
  const opacity = isPlus ? 0.92 : 0.78;
  return {
    id: i,
    leftPct,
    sizePx,
    durationSec,
    delaySec,
    driftPx,
    opacity,
    isPlus,
  };
});

/**
 * 8-Bit Pixel Snowflake SVG Icon for the header toggle & Settings.
 */
export function PixelSnowflakeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 11 11"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="w-3.5 h-3.5 fill-current"
    >
      {/* Vertical & horizontal axes */}
      <rect x="5" y="0" width="1" height="11" />
      <rect x="0" y="5" width="11" height="1" />
      {/* Diagonals */}
      <rect x="2" y="2" width="1" height="1" />
      <rect x="3" y="3" width="1" height="1" />
      <rect x="7" y="3" width="1" height="1" />
      <rect x="8" y="2" width="1" height="1" />
      <rect x="3" y="7" width="1" height="1" />
      <rect x="2" y="8" width="1" height="1" />
      <rect x="7" y="7" width="1" height="1" />
      <rect x="8" y="8" width="1" height="1" />
      {/* Tips */}
      <rect x="4" y="1" width="3" height="1" />
      <rect x="4" y="9" width="3" height="1" />
      <rect x="1" y="4" width="1" height="3" />
      <rect x="9" y="4" width="1" height="3" />
    </svg>
  );
}

/**
 * Full-viewport non-blocking 8-bit pixel snowfall overlay.
 * Uses crisp icy outlines so snowflakes stay visible on both cream and dark surfaces.
 */
export default function PixelSnowfall({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-40 pointer-events-none overflow-hidden"
    >
      {SNOWFLAKES.map((flake) => {
        const style = {
          left: `${flake.leftPct}%`,
          opacity: flake.opacity,
          animationDuration: `${flake.durationSec}s`,
          animationDelay: `${flake.delaySec}s`,
          '--snow-drift': `${flake.driftPx}px`,
        } as CSSProperties;

        return (
          <span
            key={flake.id}
            style={style}
            className="animate-pixel-snow absolute -top-4 block will-change-transform"
          >
            {flake.isPlus ? (
              <svg
                width={flake.sizePx}
                height={flake.sizePx}
                viewBox="0 0 5 5"
                shapeRendering="crispEdges"
                className="block drop-shadow-[1px_1px_0px_rgba(29,43,83,0.35)]"
              >
                <rect x="2" y="0" width="1" height="5" fill="#FFFFFF" />
                <rect x="0" y="2" width="5" height="1" fill="#FFFFFF" />
                <rect x="1" y="1" width="1" height="1" fill="#93C5FD" />
                <rect x="3" y="1" width="1" height="1" fill="#93C5FD" />
                <rect x="1" y="3" width="1" height="1" fill="#93C5FD" />
                <rect x="3" y="3" width="1" height="1" fill="#93C5FD" />
                <rect x="2" y="2" width="1" height="1" fill="#DBEAFE" />
              </svg>
            ) : (
              <span
                style={{ width: flake.sizePx, height: flake.sizePx }}
                className="block bg-white border border-pico-blue/70 shadow-[1px_1px_0px_rgba(29,43,83,0.28)]"
              />
            )}
          </span>
        );
      })}
    </div>
  );
}
