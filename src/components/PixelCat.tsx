import type { CatMood } from '../utils/streakUtils';

export type CatVariant = 'gray' | 'ginger' | 'tuxedo' | 'cream';
export type CatBackground =
  | 'cream'
  | 'park'
  | 'sunset'
  | 'night'
  | 'beach'
  | 'snow'
  | 'sakura'
  | 'space';
export type CatAccessory =
  | 'none'
  | 'ribbon'
  | 'crown'
  | 'shades'
  | 'sprout'
  | 'scarf'
  | 'bell'
  | 'beret'
  | 'santa'
  | 'antlers'
  | 'wreath'
  | 'halo'
  | 'wizard'
  | 'headphones'
  | 'monocle'
  | 'wings'
  | 'fedora'
  | 'hood'
  | 'head_ribbon'
  | 'safety_hat'
  | 'safety_vest'
  | 'party_hat'
  | 'chef_hat'
  | 'police_hat'
  | 'police_vest'
  | 'glasses'
  | 'white_dress'
  | 'bee_suit'
  | 'frog_hat'
  | 'bunny_ears'
  | 'pirate_hat'
  | 'astro_helm'
  | 'cowboy_hat'
  | 'flower_crown'
  | 'cape'
  | 'tuxedo_suit'
  | 'overalls'
  | 'kimono'
  | 'trophy_crown'
  | 'diamond_halo'
  | 'legend_aura';

export interface CatAccessoryInfo {
  id: CatAccessory;
  label: string;
  unlockDays: number;
  unlockTrophies?: number;
}

export const CAT_VARIANT_STORAGE_KEY = 'pico_cat_variant_v1';
export const CAT_ACCESSORY_STORAGE_KEY = 'pico_cat_accessory_v1';
export const CAT_ACCESSORIES_STORAGE_KEY = 'pico_cat_accessories_v1';
export const CAT_BG_STORAGE_KEY = 'pico_cat_bg_v1';

export const CAT_BACKGROUNDS: { id: CatBackground; label: string }[] = [
  { id: 'cream', label: 'Cream' },
  { id: 'park', label: 'Park' },
  { id: 'sunset', label: 'Sunset' },
  { id: 'night', label: 'Night' },
  { id: 'beach', label: 'Beach' },
  { id: 'snow', label: 'Snow' },
  { id: 'sakura', label: 'Sakura' },
  { id: 'space', label: 'Space' },
];

export function getSavedCatBackground(): CatBackground {
  const val = localStorage.getItem(CAT_BG_STORAGE_KEY);
  if (val && CAT_BACKGROUNDS.some((b) => b.id === val)) {
    return val as CatBackground;
  }
  return 'park';
}

/**
 * 8-bit pixel scenery backdrop rendered behind the cat in the Wardrobe & Portrait box.
 */
export function CatSceneBackdrop({ bg }: { bg: CatBackground }) {
  if (bg === 'cream') return null;

  if (bg === 'park') {
    return (
      <svg
        viewBox="0 0 64 48"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {/* Sky */}
        <rect x="0" y="0" width="64" height="33" fill="#83E0FF" />
        {/* Sun */}
        <rect x="52" y="4" width="6" height="6" fill="#FFEC27" />
        {/* Fluffy clouds */}
        <rect x="7" y="6" width="10" height="3" fill="#FFF1E8" />
        <rect x="9" y="4" width="6" height="2" fill="#FFF1E8" />
        <rect x="34" y="9" width="8" height="2" fill="#FFF1E8" />
        <rect x="36" y="7" width="4" height="2" fill="#FFF1E8" />
        {/* Distant hills */}
        <rect x="0" y="27" width="24" height="6" fill="#00A86B" />
        <rect x="4" y="25" width="14" height="2" fill="#00A86B" />
        <rect x="36" y="26" width="28" height="7" fill="#00A86B" />
        <rect x="42" y="24" width="16" height="2" fill="#00A86B" />
        {/* Park Tree on left */}
        <rect x="6" y="22" width="3" height="12" fill="#AB5236" />
        <rect x="2" y="14" width="11" height="9" fill="#008751" />
        <rect x="4" y="11" width="7" height="3" fill="#00E436" />
        {/* Park Bush on right */}
        <rect x="50" y="28" width="11" height="5" fill="#008751" />
        <rect x="52" y="26" width="7" height="2" fill="#00E436" />
        {/* Grass ground */}
        <rect x="0" y="33" width="64" height="15" fill="#008751" />
        <rect x="0" y="33" width="64" height="2" fill="#00E436" />
        {/* Tiny park flowers */}
        <rect x="14" y="38" width="2" height="2" fill="#FFEC27" />
        <rect x="48" y="40" width="2" height="2" fill="#FF77A8" />
        <rect x="56" y="36" width="2" height="2" fill="#FFF1E8" />
      </svg>
    );
  }

  if (bg === 'sunset') {
    return (
      <svg
        viewBox="0 0 64 48"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <rect x="0" y="0" width="64" height="14" fill="#FF77A8" />
        <rect x="0" y="14" width="64" height="12" fill="#FFA300" />
        <rect x="0" y="26" width="64" height="8" fill="#FFEC27" />
        <rect x="44" y="18" width="8" height="8" fill="#FFF1E8" />
        {/* Silhouette trees & grass */}
        <rect x="5" y="21" width="9" height="13" fill="#7E2553" />
        <rect x="0" y="34" width="64" height="14" fill="#1D2B53" />
        <rect x="0" y="34" width="64" height="2" fill="#7E2553" />
      </svg>
    );
  }

  if (bg === 'beach') {
    return (
      <svg
        viewBox="0 0 64 48"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {/* Sunny Sky */}
        <rect x="0" y="0" width="64" height="24" fill="#7DD3FC" />
        <rect x="50" y="4" width="7" height="7" fill="#FFEC27" />
        <rect x="10" y="5" width="10" height="3" fill="#FFF1E8" />
        <rect x="12" y="3" width="6" height="2" fill="#FFF1E8" />
        {/* Ocean & Waves */}
        <rect x="0" y="24" width="64" height="11" fill="#29ADFF" />
        <rect x="8" y="27" width="8" height="1" fill="#FFF1E8" />
        <rect x="36" y="29" width="10" height="1" fill="#FFF1E8" />
        <rect x="0" y="34" width="64" height="2" fill="#FFF1E8" />
        {/* Warm Sand */}
        <rect x="0" y="35" width="64" height="13" fill="#FFCCAA" />
        <rect x="0" y="43" width="64" height="5" fill="#FFA300" opacity="0.35" />
        {/* Palm Tree on left */}
        <rect x="6" y="18" width="3" height="19" fill="#AB5236" />
        <rect x="7" y="15" width="3" height="5" fill="#AB5236" />
        <rect x="1" y="12" width="8" height="3" fill="#008751" />
        <rect x="9" y="11" width="9" height="3" fill="#00A86B" />
        <rect x="4" y="9" width="9" height="3" fill="#00E436" />
      </svg>
    );
  }

  if (bg === 'snow') {
    return (
      <svg
        viewBox="0 0 64 48"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {/* Crisp Winter Sky */}
        <rect x="0" y="0" width="64" height="33" fill="#93C5FD" />
        <rect x="0" y="0" width="64" height="14" fill="#60A5FA" />
        {/* Falling Pixel Snowflakes */}
        <rect x="8" y="6" width="2" height="2" fill="#FFFFFF" />
        <rect x="22" y="12" width="2" height="2" fill="#FFFFFF" />
        <rect x="38" y="5" width="2" height="2" fill="#FFFFFF" />
        <rect x="52" y="14" width="2" height="2" fill="#FFFFFF" />
        <rect x="16" y="22" width="2" height="2" fill="#FFFFFF" />
        <rect x="46" y="21" width="2" height="2" fill="#FFFFFF" />
        {/* Snowy Pine Trees */}
        <rect x="7" y="27" width="3" height="7" fill="#7E2553" />
        <rect x="3" y="22" width="11" height="6" fill="#008751" />
        <rect x="5" y="17" width="7" height="5" fill="#008751" />
        <rect x="7" y="14" width="3" height="3" fill="#FFFFFF" />
        <rect x="53" y="27" width="3" height="7" fill="#7E2553" />
        <rect x="49" y="22" width="11" height="6" fill="#008751" />
        <rect x="51" y="18" width="7" height="4" fill="#FFFFFF" />
        {/* Snowy Ground */}
        <rect x="0" y="33" width="64" height="15" fill="#EFF6FF" />
        <rect x="0" y="33" width="64" height="2" fill="#FFFFFF" />
        <rect x="0" y="42" width="64" height="6" fill="#DBEAFE" />
      </svg>
    );
  }

  if (bg === 'sakura') {
    return (
      <svg
        viewBox="0 0 64 48"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {/* Soft Pink Spring Sky */}
        <rect x="0" y="0" width="64" height="33" fill="#FFE4EC" />
        <rect x="0" y="0" width="64" height="14" fill="#FBCFE8" />
        {/* Sakura Tree Trunk & Blossoms */}
        <rect x="5" y="18" width="4" height="16" fill="#7E2553" />
        <rect x="0" y="8" width="16" height="11" fill="#FF77A8" />
        <rect x="3" y="5" width="12" height="5" fill="#FFB3D1" />
        <rect x="48" y="20" width="4" height="14" fill="#7E2553" />
        <rect x="44" y="10" width="20" height="11" fill="#FF77A8" />
        <rect x="47" y="7" width="14" height="5" fill="#FFB3D1" />
        {/* Floating Petals */}
        <rect x="22" y="11" width="2" height="2" fill="#FF77A8" />
        <rect x="34" y="18" width="2" height="2" fill="#FFB3D1" />
        <rect x="28" y="26" width="2" height="2" fill="#FF77A8" />
        {/* Spring Grass */}
        <rect x="0" y="33" width="64" height="15" fill="#4ADE80" />
        <rect x="0" y="33" width="64" height="2" fill="#86EFAC" />
        <rect x="14" y="37" width="2" height="2" fill="#FFB3D1" />
        <rect x="42" y="39" width="2" height="2" fill="#FF77A8" />
      </svg>
    );
  }

  if (bg === 'space') {
    return (
      <svg
        viewBox="0 0 64 48"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {/* Deep Space */}
        <rect x="0" y="0" width="64" height="48" fill="#13162D" />
        {/* Subtle Nebula Band */}
        <rect x="0" y="16" width="64" height="14" fill="#2B1E4A" opacity="0.65" />
        <rect x="12" y="20" width="40" height="6" fill="#4C1D95" opacity="0.45" />
        {/* Ringed Pixel Planet */}
        <rect x="46" y="7" width="10" height="10" fill="#FFA300" />
        <rect x="48" y="9" width="6" height="2" fill="#FFEC27" />
        <rect x="42" y="11" width="18" height="2" fill="#83E0FF" />
        {/* Stars */}
        <rect x="7" y="6" width="2" height="2" fill="#FFF1E8" />
        <rect x="22" y="10" width="1" height="1" fill="#FFEC27" />
        <rect x="34" y="6" width="2" height="2" fill="#83E0FF" />
        <rect x="12" y="28" width="2" height="2" fill="#FFEC27" />
        <rect x="54" y="30" width="2" height="2" fill="#FFF1E8" />
        <rect x="28" y="36" width="1" height="1" fill="#FFF1E8" />
        {/* Moon Surface */}
        <rect x="0" y="37" width="64" height="11" fill="#475569" />
        <rect x="0" y="37" width="64" height="2" fill="#94A3B8" />
        <rect x="10" y="41" width="5" height="2" fill="#334155" />
        <rect x="46" y="42" width="6" height="2" fill="#334155" />
      </svg>
    );
  }

  // night
  return (
    <svg
      viewBox="0 0 64 48"
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    >
      <rect x="0" y="0" width="64" height="34" fill="#1D2B53" />
      {/* Moon & stars */}
      <rect x="49" y="5" width="6" height="6" fill="#FFEC27" />
      <rect x="51" y="5" width="4" height="4" fill="#1D2B53" />
      <rect x="10" y="7" width="2" height="2" fill="#FFF1E8" />
      <rect x="24" y="5" width="1" height="1" fill="#FFEC27" />
      <rect x="38" y="11" width="2" height="2" fill="#FFF1E8" />
      <rect x="18" y="16" width="1" height="1" fill="#FFF1E8" />
      {/* Night park tree & grass */}
      <rect x="5" y="18" width="9" height="16" fill="#0E4B32" />
      <rect x="0" y="34" width="64" height="14" fill="#0E4B32" />
      <rect x="0" y="34" width="64" height="2" fill="#008751" />
    </svg>
  );
}

export const CAT_VARIANTS: { id: CatVariant; label: string }[] = [
  { id: 'gray', label: 'Gray' },
  { id: 'ginger', label: 'Ginger' },
  { id: 'tuxedo', label: 'Tuxedo' },
  { id: 'cream', label: 'Siamese' },
];

export const CAT_ACCESSORIES: CatAccessoryInfo[] = [
  { id: 'none', label: 'None', unlockDays: 0 },
  { id: 'ribbon', label: 'Bow', unlockDays: 0 },
  { id: 'crown', label: 'Crown', unlockDays: 0 },
  { id: 'shades', label: 'Shades', unlockDays: 0 },
  { id: 'sprout', label: 'Sprout', unlockDays: 0 },
  { id: 'scarf', label: 'Scarf', unlockDays: 0 },
  { id: 'bell', label: 'Bell', unlockDays: 0 },
  { id: 'beret', label: 'Beret', unlockDays: 0 },
  // Christmas theme cosmetics
  { id: 'santa', label: 'Santa', unlockDays: 0 },
  { id: 'antlers', label: 'Antler', unlockDays: 0 },
  { id: 'wreath', label: 'Wreath', unlockDays: 0 },
  // Hats, Hoods & Vests
  { id: 'fedora', label: 'Fedora', unlockDays: 0 },
  { id: 'hood', label: 'Hood', unlockDays: 0 },
  { id: 'head_ribbon', label: 'Ribbon', unlockDays: 0 },
  { id: 'safety_hat', label: 'HardHat', unlockDays: 0 },
  { id: 'safety_vest', label: 'Hi-Vis', unlockDays: 0 },
  { id: 'party_hat', label: 'Party', unlockDays: 0 },
  { id: 'chef_hat', label: 'Chef', unlockDays: 0 },
  { id: 'police_hat', label: 'Cop Hat', unlockDays: 0 },
  { id: 'police_vest', label: 'CopVest', unlockDays: 0 },
  { id: 'glasses', label: 'Glasses', unlockDays: 0 },
  { id: 'white_dress', label: 'Dress', unlockDays: 0 },
  { id: 'bee_suit', label: 'Bee', unlockDays: 0 },
  // Adventure, Cute & Outfit Set
  { id: 'frog_hat', label: 'Frog', unlockDays: 0 },
  { id: 'bunny_ears', label: 'Bunny', unlockDays: 0 },
  { id: 'pirate_hat', label: 'Pirate', unlockDays: 0 },
  { id: 'astro_helm', label: 'Astro', unlockDays: 0 },
  { id: 'cowboy_hat', label: 'Cowboy', unlockDays: 0 },
  { id: 'flower_crown', label: 'Flowers', unlockDays: 0 },
  { id: 'cape', label: 'Cape', unlockDays: 0 },
  { id: 'tuxedo_suit', label: 'Tux', unlockDays: 0 },
  { id: 'overalls', label: 'Denim', unlockDays: 0 },
  { id: 'kimono', label: 'Kimono', unlockDays: 0 },
  // 5 weekly streak level-up cosmetics (7D, 14D, 21D, 28D, 35D)
  { id: 'halo', label: 'Halo', unlockDays: 7 },
  { id: 'wizard', label: 'Wizard', unlockDays: 14 },
  { id: 'headphones', label: 'Beats', unlockDays: 21 },
  { id: 'monocle', label: 'Monocle', unlockDays: 28 },
  { id: 'wings', label: 'Wings', unlockDays: 35 },
  // 3 Secret Trophy Milestone Cosmetics (5, 10, 15 trophies)
  { id: 'trophy_crown', label: 'Royal', unlockDays: 0, unlockTrophies: 5 },
  { id: 'diamond_halo', label: 'Diamond', unlockDays: 0, unlockTrophies: 10 },
  { id: 'legend_aura', label: 'Aura', unlockDays: 0, unlockTrophies: 15 },
];

export const STARTER_ACCESSORIES = CAT_ACCESSORIES.filter(
  (a) => a.unlockDays === 0 && !a.unlockTrophies,
);
export const WEEKLY_ACCESSORIES = CAT_ACCESSORIES.filter(
  (a) => a.unlockDays > 0,
);
export const TROPHY_ACCESSORIES = CAT_ACCESSORIES.filter(
  (a) => Boolean(a.unlockTrophies),
);

export function getSavedCatVariant(): CatVariant {
  const val = localStorage.getItem(CAT_VARIANT_STORAGE_KEY);
  if (val === 'gray' || val === 'ginger' || val === 'tuxedo' || val === 'cream') {
    return val;
  }
  return 'gray';
}

export function getSavedCatAccessory(): CatAccessory {
  const val = localStorage.getItem(CAT_ACCESSORY_STORAGE_KEY);
  if (val && CAT_ACCESSORIES.some((a) => a.id === val)) {
    return val as CatAccessory;
  }
  return 'none';
}

export function getSavedCatAccessories(): CatAccessory[] {
  try {
    const raw = localStorage.getItem(CAT_ACCESSORIES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const valid = parsed.filter(
          (id): id is CatAccessory =>
            typeof id === 'string' &&
            id !== 'none' &&
            CAT_ACCESSORIES.some((a) => a.id === id),
        );
        return Array.from(new Set(valid)).slice(0, 2);
      }
    }
  } catch {
    // Ignore parse errors
  }

  const legacy = getSavedCatAccessory();
  return legacy !== 'none' ? [legacy] : [];
}

export function saveCatAccessories(list: CatAccessory[]): void {
  const clean = Array.from(new Set(list.filter((id) => id !== 'none'))).slice(0, 2);
  localStorage.setItem(CAT_ACCESSORIES_STORAGE_KEY, JSON.stringify(clean));
  localStorage.setItem(CAT_ACCESSORY_STORAGE_KEY, clean[0] ?? 'none');
}

export function toggleAccessorySelection(
  current: CatAccessory[],
  target: CatAccessory,
): CatAccessory[] {
  if (target === 'none') return [];
  if (current.includes(target)) {
    return current.filter((item) => item !== target);
  }
  if (current.length >= 2) {
    return [current[1], target];
  }
  return [...current, target];
}

export type CatPatReaction = 'none' | 'pat' | 'wiggle' | 'hop' | 'super';

interface PixelCatProps {
  mood: CatMood;
  size?: 'sm' | 'md' | 'lg';
  isPetted?: boolean;
  isSuperCombo?: boolean;
  patReaction?: CatPatReaction;
  secretPhase?: 'idle' | 'vanishing' | 'gone' | 'returning';
  variant?: CatVariant;
  accessory?: CatAccessory;
  accessories?: CatAccessory[];
}

const PALETTES: Record<
  CatVariant,
  { fur: string; stripe: string; chest: string; earInner: string }
> = {
  gray: {
    fur: '#7E7872',
    stripe: '#5F574F',
    chest: '#C2C3C7',
    earInner: '#FF004D',
  },
  ginger: {
    fur: '#FFA300',
    stripe: '#D95700',
    chest: '#FFCCAA',
    earInner: '#FF004D',
  },
  tuxedo: {
    fur: '#2B3654',
    stripe: '#1D2B53',
    chest: '#FFF1E8',
    earInner: '#FF004D',
  },
  cream: {
    fur: '#FFF1E8',
    stripe: '#5F574F',
    chest: '#FFCCAA',
    earInner: '#FF004D',
  },
};

/**
 * Original 8-bit Pixel Cat with 4 coat variants ('gray', 'ginger', 'tuxedo', 'cream')
 * and 5 cosmetic accessories ('none', 'ribbon', 'crown', 'shades', 'sprout').
 */
export default function PixelCat({
  mood,
  size = 'md',
  isPetted = false,
  isSuperCombo = false,
  patReaction = 'none',
  secretPhase = 'idle',
  variant = 'gray',
  accessory = 'none',
  accessories,
}: PixelCatProps) {
  const equipped = new Set<CatAccessory>(
    accessories && accessories.length > 0
      ? accessories.filter((id) => id !== 'none')
      : accessory !== 'none'
        ? [accessory]
        : [],
  );
  const has = (id: CatAccessory) => equipped.has(id);
  const dimensions = {
    sm: 'w-14 h-12',
    md: 'w-20 h-16',
    lg: 'w-24 h-20',
  }[size];

  if (secretPhase === 'gone') {
    return (
      <div
        className={`${dimensions} flex items-center justify-center font-heading text-[8px] text-pico-gray select-none`}
        aria-label="Cat is hiding"
      >
        ...
      </div>
    );
  }

  const effectiveReaction: CatPatReaction =
    patReaction !== 'none'
      ? patReaction
      : isSuperCombo
        ? 'super'
        : isPetted
          ? 'pat'
          : 'none';

  const animClass =
    secretPhase === 'vanishing'
      ? 'animate-cat-vanish'
      : secretPhase === 'returning'
        ? 'animate-cat-spin-return'
        : effectiveReaction === 'super'
          ? 'animate-cat-super'
          : effectiveReaction === 'wiggle'
            ? 'animate-cat-wiggle'
            : effectiveReaction === 'hop'
              ? 'animate-cat-hop'
              : effectiveReaction === 'pat'
                ? 'animate-cat-pat'
                : mood === 'sleepy'
                  ? 'animate-cat-breathe'
                  : mood === 'happy' || mood === 'neutral'
                    ? 'animate-cat-idle'
                    : 'transition-transform duration-150';

  const isActiveReaction =
    effectiveReaction !== 'none' || secretPhase === 'returning';
  const colors = PALETTES[variant] ?? PALETTES.gray;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 20"
      shapeRendering="crispEdges"
      role="img"
      aria-label={`Pixel ${variant} companion cat feeling ${mood}`}
      className={`${dimensions} select-none ${animClass}`}
    >
      {/* --- MOOD: SLEEPY (Curled loaf posture + floating Blue Zzz) --- */}
      {mood === 'sleepy' && !isActiveReaction ? (
        <g>
          {/* Floating Zzz in PICO Blue */}
          <g className="animate-zzz-float">
            <rect x="17" y="2" width="3" height="1" fill="#29ADFF" />
            <rect x="18" y="3" width="1" height="1" fill="#29ADFF" />
            <rect x="17" y="4" width="3" height="1" fill="#29ADFF" />

            <rect x="20" y="5" width="2" height="1" fill="#29ADFF" />
            <rect x="20" y="6" width="2" height="1" fill="#29ADFF" />
          </g>

          {/* Ears */}
          <rect x="4" y="7" width="3" height="2" fill="#1D2B53" />
          <rect x="5" y="8" width="1" height="1" fill={colors.earInner} />
          <rect x="11" y="7" width="3" height="2" fill="#1D2B53" />
          <rect x="12" y="8" width="1" height="1" fill={colors.earInner} />

          {/* Curled Body Outline */}
          <rect x="3" y="9" width="16" height="8" fill="#1D2B53" />
          <rect x="2" y="11" width="18" height="5" fill="#1D2B53" />

          {/* Curled Body Fill */}
          <rect x="4" y="10" width="14" height="6" fill={colors.fur} />
          <rect x="3" y="11" width="16" height="4" fill={colors.fur} />
          <rect x="6" y="13" width="6" height="2" fill={colors.chest} />

          {/* Stripes on Back */}
          <rect x="14" y="10" width="2" height="3" fill={colors.stripe} />
          <rect x="17" y="11" width="1" height="3" fill={colors.stripe} />
          <rect x="8" y="10" width="2" height="1" fill={colors.stripe} />

          {/* Closed Sleeping Eyes (- -) */}
          <rect x="5" y="12" width="2" height="1" fill="#1D2B53" />
          <rect x="11" y="12" width="2" height="1" fill="#1D2B53" />

          {/* Pink Nose */}
          <rect x="8" y="13" width="2" height="1" fill="#FF004D" />

          {/* Curled Tail Tucked in Front */}
          <rect x="13" y="14" width="5" height="1" fill="#1D2B53" />
          <rect x="14" y="15" width="4" height="1" fill={colors.stripe} />

          {/* Sleeping Head & Neck Accessories */}
          {has('crown') && (
            <g>
              <rect x="7" y="6" width="5" height="2" fill="#FFA300" />
              <rect x="7" y="5" width="1" height="1" fill="#FFA300" />
              <rect x="9" y="5" width="1" height="1" fill="#FFA300" />
              <rect x="11" y="5" width="1" height="1" fill="#FFA300" />
              <rect x="9" y="6" width="1" height="1" fill="#FF004D" />
            </g>
          )}
          {has('sprout') && (
            <g>
              <rect x="8" y="6" width="1" height="3" fill="#008751" />
              <rect x="6" y="5" width="2" height="2" fill="#008751" />
              <rect x="9" y="5" width="2" height="1" fill="#008751" />
            </g>
          )}
          {has('ribbon') && (
            <g>
              <rect x="6" y="14" width="5" height="2" fill="#FF004D" />
              <rect x="8" y="14" width="1" height="2" fill="#FFA300" />
            </g>
          )}
          {has('shades') && (
            <g>
              <rect x="4" y="11" width="10" height="1" fill="#1D2B53" />
              <rect x="4" y="12" width="4" height="2" fill="#1D2B53" />
              <rect x="10" y="12" width="4" height="2" fill="#1D2B53" />
              <rect x="5" y="12" width="1" height="1" fill="#29ADFF" />
              <rect x="11" y="12" width="1" height="1" fill="#29ADFF" />
            </g>
          )}
          {has('scarf') && (
            <g>
              <rect x="4" y="14" width="10" height="2" fill="#29ADFF" />
              <rect x="6" y="14" width="2" height="2" fill="#FFF1E8" />
              <rect x="10" y="15" width="3" height="2" fill="#29ADFF" />
            </g>
          )}
          {has('bell') && (
            <g>
              <rect x="5" y="14" width="8" height="1" fill="#FF004D" />
              <rect x="8" y="15" width="2" height="2" fill="#FFA300" />
            </g>
          )}
          {has('beret') && (
            <g>
              <rect x="5" y="7" width="8" height="2" fill="#FF004D" />
              <rect x="6" y="6" width="6" height="1" fill="#FF004D" />
              <rect x="9" y="5" width="1" height="1" fill="#1D2B53" />
            </g>
          )}
          {has('santa') && (
            <g>
              <rect x="5" y="7" width="8" height="2" fill="#FFF1E8" />
              <rect x="6" y="5" width="6" height="2" fill="#FF004D" />
              <rect x="8" y="4" width="5" height="1" fill="#FF004D" />
              <rect x="13" y="4" width="2" height="2" fill="#FFF1E8" />
            </g>
          )}
          {has('antlers') && (
            <g>
              <rect x="4" y="5" width="1" height="3" fill="#8B4513" />
              <rect x="3" y="4" width="1" height="2" fill="#8B4513" />
              <rect x="13" y="5" width="1" height="3" fill="#8B4513" />
              <rect x="14" y="4" width="1" height="2" fill="#8B4513" />
              <rect x="8" y="13" width="2" height="1" fill="#FF004D" />
            </g>
          )}
          {has('wreath') && (
            <g>
              <rect x="5" y="14" width="8" height="2" fill="#008751" />
              <rect x="6" y="14" width="1" height="1" fill="#FF004D" />
              <rect x="9" y="15" width="1" height="1" fill="#FF004D" />
              <rect x="11" y="14" width="1" height="1" fill="#FFA300" />
            </g>
          )}
          {has('halo') && (
            <g>
              <rect x="6" y="4" width="6" height="1" fill="#FFA300" />
              <rect x="5" y="5" width="1" height="1" fill="#FFA300" />
              <rect x="12" y="5" width="1" height="1" fill="#FFA300" />
              <rect x="6" y="6" width="6" height="1" fill="#FFF1E8" />
            </g>
          )}
          {has('wizard') && (
            <g>
              <rect x="4" y="8" width="10" height="1" fill="#1D2B53" />
              <rect x="6" y="6" width="6" height="2" fill="#29ADFF" />
              <rect x="7" y="4" width="4" height="2" fill="#29ADFF" />
              <rect x="8" y="3" width="2" height="1" fill="#FFA300" />
              <rect x="6" y="7" width="6" height="1" fill="#FFA300" />
            </g>
          )}
          {has('headphones') && (
            <g>
              <rect x="5" y="6" width="8" height="1" fill="#1D2B53" />
              <rect x="3" y="9" width="2" height="4" fill="#FF004D" />
              <rect x="13" y="9" width="2" height="4" fill="#FF004D" />
              <rect x="3" y="10" width="1" height="2" fill="#29ADFF" />
              <rect x="14" y="10" width="1" height="2" fill="#29ADFF" />
            </g>
          )}
          {has('monocle') && (
            <g>
              <rect x="10" y="11" width="4" height="3" fill="#FFA300" />
              <rect x="11" y="12" width="2" height="1" fill="#29ADFF" />
              <rect x="14" y="13" width="1" height="2" fill="#FFA300" />
            </g>
          )}
          {has('wings') && (
            <g>
              <rect x="12" y="7" width="4" height="2" fill="#FFF1E8" />
              <rect x="13" y="9" width="4" height="2" fill="#29ADFF" />
              <rect x="12" y="8" width="1" height="2" fill="#1D2B53" />
            </g>
          )}
          {has('trophy_crown') && (
            <g>
              <rect x="6" y="4" width="7" height="3" fill="#1D2B53" />
              <rect x="6" y="5" width="7" height="2" fill="#FFEC27" />
              <rect x="6" y="4" width="1" height="1" fill="#FFEC27" />
              <rect x="9" y="3" width="1" height="2" fill="#FFEC27" />
              <rect x="12" y="4" width="1" height="1" fill="#FFEC27" />
              <rect x="9" y="5" width="1" height="1" fill="#29ADFF" />
            </g>
          )}
          {has('diamond_halo') && (
            <g>
              <rect x="5" y="4" width="8" height="1" fill="#83E0FF" />
              <rect x="6" y="3" width="6" height="1" fill="#FFFFFF" />
              <rect x="4" y="5" width="1" height="1" fill="#29ADFF" />
              <rect x="13" y="5" width="1" height="1" fill="#29ADFF" />
            </g>
          )}
          {has('legend_aura') && (
            <g className="animate-heart-idle">
              <rect x="1" y="6" width="1" height="1" fill="#FFEC27" />
              <rect x="19" y="8" width="1" height="1" fill="#29ADFF" />
              <rect x="15" y="4" width="1" height="1" fill="#FF77A8" />
              <rect x="3" y="16" width="1" height="1" fill="#00E436" />
            </g>
          )}
        </g>
      ) : (
        /* --- MOODS: HAPPY, NEUTRAL, SAD (Sitting Cat Posture) --- */
        <g>
          {/* Floating Heart when HAPPY or PETTED */}
          {(mood === 'happy' || isActiveReaction) && (
            <g className={isActiveReaction ? 'animate-heart-float' : 'animate-heart-idle'}>
              <rect x="18" y="2" width="2" height="1" fill="#FF004D" />
              <rect x="21" y="2" width="2" height="1" fill="#FF004D" />
              <rect x="17" y="3" width="7" height="2" fill="#FF004D" />
              <rect x="18" y="5" width="5" height="1" fill="#FF004D" />
              <rect x="19" y="6" width="3" height="1" fill="#FF004D" />
              <rect x="20" y="7" width="1" height="1" fill="#FF004D" />
            </g>
          )}

          {/* Extra left sparkle when patted + confetti on 5x Super Combo */}
          {isActiveReaction && (
            <g className="animate-heart-float">
              <rect x="1" y="2" width="1" height="3" fill="#FFA300" />
              <rect x="0" y="3" width="3" height="1" fill="#FFA300" />
            </g>
          )}
          {isSuperCombo && (
            <g>
              <rect x="1" y="14" width="2" height="2" fill="#29ADFF" />
              <rect x="21" y="13" width="2" height="2" fill="#008751" />
              <rect x="9" y="1" width="2" height="2" fill="#FFA300" />
            </g>
          )}

          {/* Ears: Droopy if SAD, Perky if HAPPY/NEUTRAL */}
          {mood === 'sad' && !isActiveReaction ? (
            <g>
              <rect x="3" y="4" width="4" height="2" fill="#1D2B53" />
              <rect x="4" y="5" width="2" height="1" fill={colors.stripe} />
              <rect x="13" y="4" width="4" height="2" fill="#1D2B53" />
              <rect x="14" y="5" width="2" height="1" fill={colors.stripe} />
            </g>
          ) : (
            <g className="animate-ear-twitch">
              <rect x="4" y="2" width="2" height="1" fill="#1D2B53" />
              <rect x="3" y="3" width="4" height="2" fill="#1D2B53" />
              <rect x="4" y="4" width="2" height="1" fill={colors.earInner} />

              <rect x="14" y="2" width="2" height="1" fill="#1D2B53" />
              <rect x="13" y="3" width="4" height="2" fill="#1D2B53" />
              <rect x="14" y="4" width="2" height="1" fill={colors.earInner} />
            </g>
          )}

          {/* Head Outline (Navy) */}
          <rect x="3" y="5" width="14" height="7" fill="#1D2B53" />
          <rect x="2" y="6" width="16" height="5" fill="#1D2B53" />

          {/* Head Fill */}
          <rect x="4" y="5" width="12" height="6" fill={colors.fur} />
          <rect x="3" y="6" width="14" height="4" fill={colors.fur} />
          <rect x="6" y="8" width="8" height="3" fill={colors.chest} />
          <rect x="9" y="5" width="2" height="2" fill={colors.stripe} />
          <rect x="4" y="5" width="2" height="1" fill={colors.stripe} />
          <rect x="14" y="5" width="2" height="1" fill={colors.stripe} />

          {/* Whiskers */}
          <rect x="1" y="8" width="2" height="1" fill="#1D2B53" />
          <rect x="1" y="10" width="2" height="1" fill="#1D2B53" />
          <rect x="17" y="8" width="2" height="1" fill="#1D2B53" />
          <rect x="17" y="10" width="2" height="1" fill="#1D2B53" />

          {/* Eyes by Mood (or Cool Shades if equipped) */}
          {has('shades') ? (
            <g>
              {/* Pixel Sunglasses */}
              <rect x="3" y="6" width="14" height="1" fill="#1D2B53" />
              <rect x="4" y="7" width="5" height="2" fill="#1D2B53" />
              <rect x="11" y="7" width="5" height="2" fill="#1D2B53" />
              <rect x="5" y="7" width="1" height="1" fill="#29ADFF" />
              <rect x="12" y="7" width="1" height="1" fill="#29ADFF" />
            </g>
          ) : isSuperCombo ? (
            <g>
              <rect x="5" y="6" width="1" height="1" fill="#1D2B53" />
              <rect x="6" y="7" width="1" height="1" fill="#1D2B53" />
              <rect x="5" y="8" width="1" height="1" fill="#1D2B53" />

              <rect x="14" y="6" width="1" height="1" fill="#1D2B53" />
              <rect x="13" y="7" width="1" height="1" fill="#1D2B53" />
              <rect x="14" y="8" width="1" height="1" fill="#1D2B53" />

              <rect x="4" y="8" width="2" height="1" fill="#FF004D" />
              <rect x="14" y="8" width="2" height="1" fill="#FF004D" />
            </g>
          ) : mood === 'happy' || isPetted ? (
            <g>
              <rect x="5" y="7" width="1" height="1" fill="#1D2B53" />
              <rect x="6" y="6" width="1" height="1" fill="#1D2B53" />
              <rect x="7" y="7" width="1" height="1" fill="#1D2B53" />

              <rect x="12" y="7" width="1" height="1" fill="#1D2B53" />
              <rect x="13" y="6" width="1" height="1" fill="#1D2B53" />
              <rect x="14" y="7" width="1" height="1" fill="#1D2B53" />

              <rect x="4" y="8" width="2" height="1" fill="#FF004D" />
              <rect x="14" y="8" width="2" height="1" fill="#FF004D" />
            </g>
          ) : mood === 'sad' ? (
            <g>
              <rect x="5" y="7" width="2" height="2" fill="#1D2B53" />
              <rect x="5" y="7" width="1" height="1" fill="#FFF1E8" />
              <rect x="5" y="9" width="1" height="2" fill="#29ADFF" />

              <rect x="13" y="7" width="2" height="2" fill="#1D2B53" />
              <rect x="13" y="7" width="1" height="1" fill="#FFF1E8" />
              <rect x="14" y="9" width="1" height="2" fill="#29ADFF" />
            </g>
          ) : (
            <g className="animate-eye-blink">
              <rect x="5" y="7" width="2" height="2" fill="#1D2B53" />
              <rect x="5" y="7" width="1" height="1" fill="#FFF1E8" />

              <rect x="13" y="7" width="2" height="2" fill="#1D2B53" />
              <rect x="13" y="7" width="1" height="1" fill="#FFF1E8" />
            </g>
          )}

          {/* Nose & Mouth */}
          <rect x="9" y="8" width="2" height="1" fill="#FF004D" />
          {mood === 'sad' && !isActiveReaction ? (
            <rect x="9" y="10" width="2" height="1" fill="#1D2B53" />
          ) : (
            <g>
              <rect x="8" y="9" width="1" height="1" fill="#1D2B53" />
              <rect x="11" y="9" width="1" height="1" fill="#1D2B53" />
            </g>
          )}

          {/* Sitting Torso & Paws */}
          <rect x="5" y="12" width="10" height="6" fill="#1D2B53" />
          <rect x="6" y="12" width="8" height="5" fill={colors.fur} />
          <rect x="8" y="12" width="4" height="3" fill={colors.chest} />
          <rect x="6" y="16" width="3" height="2" fill={colors.chest} />
          <rect x="11" y="16" width="3" height="2" fill={colors.chest} />
          <rect x="5" y="18" width="10" height="1" fill="#1D2B53" />

          {/* Cosmetic Accessories on Head / Neck */}
          {has('ribbon') && (
            <g>
              {/* Cute Red Bow Tie on Neck */}
              <rect x="7" y="11" width="2" height="3" fill="#FF004D" />
              <rect x="11" y="11" width="2" height="3" fill="#FF004D" />
              <rect x="9" y="12" width="2" height="1" fill="#FFA300" />
            </g>
          )}

          {has('crown') && (
            <g>
              {/* Gold Pixel Crown on Forehead */}
              <rect x="7" y="1" width="1" height="1" fill="#FFA300" />
              <rect x="9" y="0" width="2" height="2" fill="#FFA300" />
              <rect x="12" y="1" width="1" height="1" fill="#FFA300" />
              <rect x="7" y="2" width="6" height="2" fill="#FFA300" />
              <rect x="9" y="2" width="2" height="1" fill="#FF004D" />
              <rect x="7" y="4" width="6" height="1" fill="#1D2B53" />
            </g>
          )}

          {has('sprout') && (
            <g>
              {/* Green Pixel Leaf Sprout on Top of Head */}
              <rect x="9" y="2" width="1" height="3" fill="#008751" />
              <rect x="7" y="1" width="2" height="2" fill="#008751" />
              <rect x="10" y="1" width="2" height="1" fill="#008751" />
            </g>
          )}

          {has('scarf') && (
            <g>
              {/* Cozy Blue & Cream Striped Scarf */}
              <rect x="5" y="11" width="10" height="2" fill="#29ADFF" />
              <rect x="7" y="11" width="2" height="2" fill="#FFF1E8" />
              <rect x="11" y="11" width="2" height="2" fill="#FFF1E8" />
              <rect x="6" y="13" width="3" height="3" fill="#29ADFF" />
              <rect x="7" y="14" width="1" height="1" fill="#FFF1E8" />
            </g>
          )}

          {has('bell') && (
            <g>
              {/* Red Collar + Golden Bell */}
              <rect x="5" y="11" width="10" height="1" fill="#FF004D" />
              <rect x="9" y="12" width="2" height="2" fill="#FFA300" />
              <rect x="9" y="13" width="1" height="1" fill="#FFF1E8" />
            </g>
          )}

          {has('beret') && (
            <g>
              {/* Red Artist Beret */}
              <rect x="5" y="3" width="9" height="2" fill="#FF004D" />
              <rect x="6" y="2" width="7" height="1" fill="#FF004D" />
              <rect x="9" y="1" width="1" height="1" fill="#1D2B53" />
              <rect x="5" y="5" width="9" height="1" fill="#1D2B53" />
            </g>
          )}

          {has('santa') && (
            <g>
              {/* Christmas Santa Hat */}
              <rect x="4" y="4" width="11" height="2" fill="#FFF1E8" />
              <rect x="5" y="2" width="9" height="2" fill="#FF004D" />
              <rect x="7" y="0" width="6" height="2" fill="#FF004D" />
              <rect x="13" y="1" width="2" height="1" fill="#FF004D" />
              <rect x="15" y="1" width="2" height="2" fill="#FFF1E8" />
            </g>
          )}

          {has('antlers') && (
            <g>
              {/* Christmas Reindeer Antlers + Red Nose */}
              <rect x="4" y="1" width="1" height="3" fill="#8B4513" />
              <rect x="2" y="0" width="2" height="2" fill="#8B4513" />
              <rect x="5" y="1" width="1" height="1" fill="#8B4513" />
              <rect x="15" y="1" width="1" height="3" fill="#8B4513" />
              <rect x="16" y="0" width="2" height="2" fill="#8B4513" />
              <rect x="14" y="1" width="1" height="1" fill="#8B4513" />
              <rect x="9" y="8" width="2" height="2" fill="#FF004D" />
            </g>
          )}

          {has('wreath') && (
            <g>
              {/* Christmas Holly Wreath Collar */}
              <rect x="5" y="11" width="10" height="2" fill="#008751" />
              <rect x="6" y="11" width="1" height="1" fill="#FF004D" />
              <rect x="13" y="11" width="1" height="1" fill="#FF004D" />
              <rect x="9" y="12" width="2" height="1" fill="#FFA300" />
            </g>
          )}

          {has('halo') && (
            <g>
              {/* Week 1 (7D): Golden Pixel Halo */}
              <rect x="6" y="0" width="8" height="1" fill="#FFA300" />
              <rect x="5" y="1" width="1" height="1" fill="#FFA300" />
              <rect x="14" y="1" width="1" height="1" fill="#FFA300" />
              <rect x="6" y="2" width="8" height="1" fill="#FFF1E8" />
            </g>
          )}

          {has('wizard') && (
            <g>
              {/* Week 2 (14D): Blue & Gold Wizard Hat */}
              <rect x="3" y="4" width="14" height="1" fill="#1D2B53" />
              <rect x="6" y="2" width="8" height="2" fill="#29ADFF" />
              <rect x="8" y="0" width="4" height="2" fill="#29ADFF" />
              <rect x="9" y="0" width="2" height="1" fill="#FFA300" />
              <rect x="6" y="3" width="8" height="1" fill="#FFA300" />
            </g>
          )}

          {has('headphones') && (
            <g>
              {/* Week 3 (21D): Retro Pixel Headphones */}
              <rect x="5" y="2" width="10" height="1" fill="#1D2B53" />
              <rect x="3" y="3" width="2" height="3" fill="#1D2B53" />
              <rect x="15" y="3" width="2" height="3" fill="#1D2B53" />
              <rect x="2" y="6" width="2" height="4" fill="#FF004D" />
              <rect x="16" y="6" width="2" height="4" fill="#FF004D" />
              <rect x="2" y="7" width="1" height="2" fill="#29ADFF" />
              <rect x="17" y="7" width="1" height="2" fill="#29ADFF" />
            </g>
          )}

          {has('monocle') && (
            <g>
              {/* Week 4 (28D): Fancy Gold Monocle */}
              <rect x="12" y="6" width="4" height="3" fill="#FFA300" />
              <rect x="13" y="7" width="2" height="1" fill="#29ADFF" />
              <rect x="16" y="8" width="1" height="4" fill="#FFA300" />
            </g>
          )}

          {has('wings') && (
            <g>
              {/* Week 5 (35D): Pixel Angel Wings */}
              <rect x="1" y="12" width="4" height="2" fill="#FFF1E8" />
              <rect x="2" y="14" width="3" height="2" fill="#29ADFF" />
              <rect x="1" y="11" width="3" height="1" fill="#1D2B53" />
              <rect x="15" y="12" width="4" height="2" fill="#FFF1E8" />
              <rect x="15" y="14" width="3" height="2" fill="#29ADFF" />
              <rect x="16" y="11" width="3" height="1" fill="#1D2B53" />
            </g>
          )}

          {has('fedora') && (
            <g>
              {/* Black Fedora */}
              <rect x="3" y="4" width="14" height="1" fill="#111827" />
              <rect x="5" y="1" width="10" height="3" fill="#111827" />
              <rect x="5" y="3" width="10" height="1" fill="#5F574F" />
              <rect x="7" y="1" width="6" height="1" fill="#374151" />
            </g>
          )}

          {has('hood') && (
            <g>
              {/* Red Hood */}
              <rect x="3" y="3" width="14" height="2" fill="#FF004D" />
              <rect x="3" y="5" width="2" height="7" fill="#FF004D" />
              <rect x="15" y="5" width="2" height="7" fill="#FF004D" />
              <rect x="4" y="11" width="12" height="2" fill="#B51748" />
            </g>
          )}

          {has('head_ribbon') && (
            <g>
              {/* Head Ribbon with dark outline so it pops cleanly */}
              <rect x="5" y="1" width="10" height="4" fill="#1D2B53" />
              <rect x="6" y="2" width="3" height="2" fill="#FF77A8" />
              <rect x="11" y="2" width="3" height="2" fill="#FF77A8" />
              <rect x="9" y="2" width="2" height="2" fill="#FF004D" />
              <rect x="7" y="4" width="2" height="2" fill="#FF004D" />
              <rect x="11" y="4" width="2" height="2" fill="#FF004D" />
            </g>
          )}

          {has('safety_hat') && (
            <g>
              {/* Safety Hard Hat */}
              <rect x="3" y="4" width="14" height="1" fill="#FFA300" />
              <rect x="5" y="1" width="10" height="3" fill="#FFEC27" />
              <rect x="9" y="1" width="2" height="3" fill="#FFA300" />
              <rect x="6" y="0" width="8" height="1" fill="#FFEC27" />
            </g>
          )}

          {has('safety_vest') && (
            <g>
              {/* Hi-Vis Safety Vest */}
              <rect x="6" y="12" width="3" height="5" fill="#FFA300" />
              <rect x="11" y="12" width="3" height="5" fill="#FFA300" />
              <rect x="6" y="14" width="3" height="1" fill="#FFEC27" />
              <rect x="11" y="14" width="3" height="1" fill="#FFEC27" />
            </g>
          )}

          {has('party_hat') && (
            <g>
              {/* Party Hat */}
              <rect x="6" y="4" width="8" height="1" fill="#FFEC27" />
              <rect x="7" y="2" width="6" height="2" fill="#29ADFF" />
              <rect x="8" y="1" width="4" height="1" fill="#FF77A8" />
              <rect x="9" y="0" width="2" height="1" fill="#FF004D" />
            </g>
          )}

          {has('chef_hat') && (
            <g>
              {/* Chef Hat with dark navy outline so it stays visible on white/cream */}
              <rect x="5" y="0" width="10" height="1" fill="#1D2B53" />
              <rect x="3" y="1" width="14" height="3" fill="#1D2B53" />
              <rect x="4" y="4" width="12" height="2" fill="#1D2B53" />
              <rect x="6" y="0" width="8" height="1" fill="#FFFFFF" />
              <rect x="4" y="1" width="12" height="2" fill="#FFFFFF" />
              <rect x="5" y="3" width="10" height="1" fill="#FFF1E8" />
              <rect x="5" y="4" width="10" height="1" fill="#C2C3C7" />
              <rect x="7" y="1" width="1" height="2" fill="#C2C3C7" />
              <rect x="12" y="1" width="1" height="2" fill="#C2C3C7" />
            </g>
          )}

          {has('police_hat') && (
            <g>
              {/* Police Hat */}
              <rect x="4" y="4" width="12" height="1" fill="#1D2B53" />
              <rect x="5" y="2" width="10" height="2" fill="#29366F" />
              <rect x="6" y="1" width="8" height="1" fill="#29366F" />
              <rect x="9" y="2" width="2" height="2" fill="#FFEC27" />
            </g>
          )}

          {has('police_vest') && (
            <g>
              {/* Police Vest */}
              <rect x="6" y="12" width="8" height="5" fill="#1D2B53" />
              <rect x="9" y="12" width="2" height="5" fill="#29366F" />
              <rect x="11" y="13" width="2" height="2" fill="#FFEC27" />
            </g>
          )}

          {has('glasses') && (
            <g>
              {/* Pixel Reading Glasses */}
              <rect x="4" y="6" width="4" height="3" fill="#1D2B53" />
              <rect x="12" y="6" width="4" height="3" fill="#1D2B53" />
              <rect x="8" y="7" width="4" height="1" fill="#1D2B53" />
              <rect x="5" y="7" width="2" height="1" fill="#83E0FF" />
              <rect x="13" y="7" width="2" height="1" fill="#83E0FF" />
            </g>
          )}

          {has('white_dress') && (
            <g>
              {/* White Dress with dark outline & pink waist ribbon */}
              <rect x="6" y="12" width="8" height="2" fill="#FFFFFF" />
              <rect x="5" y="14" width="10" height="4" fill="#1D2B53" />
              <rect x="6" y="14" width="8" height="3" fill="#FFFFFF" />
              <rect x="6" y="13" width="8" height="1" fill="#FF77A8" />
              <rect x="9" y="13" width="2" height="1" fill="#FF004D" />
            </g>
          )}

          {has('bee_suit') && (
            <g>
              {/* Bee Suit: striped body + tiny wings + antennae */}
              <rect x="7" y="1" width="1" height="3" fill="#1D2B53" />
              <rect x="12" y="1" width="1" height="3" fill="#1D2B53" />
              <rect x="6" y="0" width="2" height="1" fill="#FFEC27" />
              <rect x="12" y="0" width="2" height="1" fill="#FFEC27" />
              <rect x="6" y="12" width="8" height="5" fill="#FFEC27" />
              <rect x="6" y="13" width="8" height="1" fill="#1D2B53" />
              <rect x="6" y="15" width="8" height="1" fill="#1D2B53" />
              <rect x="3" y="12" width="2" height="2" fill="#83E0FF" />
              <rect x="15" y="12" width="2" height="2" fill="#83E0FF" />
            </g>
          )}

          {has('frog_hat') && (
            <g>
              {/* Cute Green Frog Hat with popping eyes */}
              <rect x="4" y="2" width="12" height="3" fill="#008751" />
              <rect x="5" y="3" width="10" height="2" fill="#00E436" />
              <rect x="5" y="0" width="3" height="3" fill="#008751" />
              <rect x="12" y="0" width="3" height="3" fill="#008751" />
              <rect x="6" y="1" width="2" height="2" fill="#FFFFFF" />
              <rect x="12" y="1" width="2" height="2" fill="#FFFFFF" />
              <rect x="6" y="1" width="1" height="1" fill="#1D2B53" />
              <rect x="13" y="1" width="1" height="1" fill="#1D2B53" />
            </g>
          )}

          {has('bunny_ears') && (
            <g>
              {/* Tall Bunny Ears with dark outline & pink inner */}
              <rect x="5" y="0" width="3" height="4" fill="#1D2B53" />
              <rect x="12" y="0" width="3" height="4" fill="#1D2B53" />
              <rect x="6" y="0" width="2" height="4" fill="#FFFFFF" />
              <rect x="12" y="0" width="2" height="4" fill="#FFFFFF" />
              <rect x="6" y="1" width="1" height="2" fill="#FF77A8" />
              <rect x="13" y="1" width="1" height="2" fill="#FF77A8" />
            </g>
          )}

          {has('pirate_hat') && (
            <g>
              {/* Pirate Captain Hat with skull emblem */}
              <rect x="2" y="3" width="16" height="2" fill="#1D2B53" />
              <rect x="4" y="1" width="12" height="3" fill="#111827" />
              <rect x="6" y="0" width="8" height="1" fill="#111827" />
              <rect x="3" y="4" width="14" height="1" fill="#FFA300" />
              <rect x="9" y="1" width="2" height="2" fill="#FFF1E8" />
            </g>
          )}

          {has('astro_helm') && (
            <g>
              {/* Retro Astronaut Helmet Bubble */}
              <rect x="3" y="3" width="14" height="1" fill="#1D2B53" />
              <rect x="2" y="4" width="1" height="7" fill="#1D2B53" />
              <rect x="17" y="4" width="1" height="7" fill="#1D2B53" />
              <rect x="3" y="11" width="14" height="1" fill="#FFFFFF" />
              <rect x="4" y="4" width="12" height="7" fill="#83E0FF" opacity="0.28" />
              <rect x="4" y="5" width="2" height="2" fill="#FFFFFF" opacity="0.75" />
            </g>
          )}

          {has('cowboy_hat') && (
            <g>
              {/* Brown Western Cowboy Hat */}
              <rect x="2" y="3" width="2" height="1" fill="#7E2553" />
              <rect x="16" y="3" width="2" height="1" fill="#7E2553" />
              <rect x="3" y="4" width="14" height="1" fill="#AB5236" />
              <rect x="6" y="1" width="8" height="3" fill="#AB5236" />
              <rect x="6" y="3" width="8" height="1" fill="#FFEC27" />
              <rect x="7" y="1" width="2" height="1" fill="#7E2553" />
              <rect x="11" y="1" width="2" height="1" fill="#7E2553" />
            </g>
          )}

          {has('flower_crown') && (
            <g>
              {/* Spring Flower Crown */}
              <rect x="5" y="3" width="10" height="2" fill="#008751" />
              <rect x="5" y="2" width="2" height="2" fill="#FF77A8" />
              <rect x="9" y="2" width="2" height="2" fill="#FFEC27" />
              <rect x="13" y="2" width="2" height="2" fill="#29ADFF" />
              <rect x="7" y="3" width="2" height="1" fill="#FFF1E8" />
              <rect x="11" y="3" width="2" height="1" fill="#FF004D" />
            </g>
          )}

          {has('cape') && (
            <g>
              {/* Heroic Red Cape with Gold Clasp */}
              <rect x="4" y="12" width="2" height="6" fill="#FF004D" />
              <rect x="14" y="12" width="2" height="6" fill="#FF004D" />
              <rect x="5" y="11" width="10" height="2" fill="#B51748" />
              <rect x="9" y="11" width="2" height="2" fill="#FFEC27" />
            </g>
          )}

          {has('tuxedo_suit') && (
            <g>
              {/* Formal Tuxedo Suit with Red Bowtie */}
              <rect x="6" y="12" width="8" height="5" fill="#111827" />
              <rect x="9" y="12" width="2" height="4" fill="#FFFFFF" />
              <rect x="8" y="12" width="4" height="1" fill="#FF004D" />
              <rect x="9" y="14" width="1" height="1" fill="#1D2B53" />
            </g>
          )}

          {has('overalls') && (
            <g>
              {/* Blue Denim Overalls with Gold Buttons */}
              <rect x="6" y="13" width="8" height="4" fill="#2563EB" />
              <rect x="6" y="12" width="2" height="2" fill="#1D4ED8" />
              <rect x="12" y="12" width="2" height="2" fill="#1D4ED8" />
              <rect x="6" y="13" width="1" height="1" fill="#FFEC27" />
              <rect x="13" y="13" width="1" height="1" fill="#FFEC27" />
              <rect x="8" y="14" width="4" height="2" fill="#1D4ED8" />
            </g>
          )}

          {has('kimono') && (
            <g>
              {/* Festive Indigo & Pink Sash Kimono */}
              <rect x="5" y="12" width="10" height="5" fill="#1D2B53" />
              <rect x="6" y="12" width="8" height="5" fill="#29ADFF" />
              <rect x="6" y="14" width="8" height="2" fill="#FF77A8" />
              <rect x="9" y="14" width="2" height="2" fill="#FFEC27" />
              <rect x="8" y="12" width="4" height="1" fill="#FFF1E8" />
            </g>
          )}

          {has('trophy_crown') && (
            <g>
              {/* Secret Milestone (5 Trophies): Jeweled Royal Trophy Crown */}
              <rect x="5" y="1" width="10" height="4" fill="#1D2B53" />
              <rect x="6" y="2" width="8" height="2" fill="#FFEC27" />
              <rect x="6" y="1" width="1" height="1" fill="#FFEC27" />
              <rect x="9" y="0" width="2" height="2" fill="#FFEC27" />
              <rect x="13" y="1" width="1" height="1" fill="#FFEC27" />
              <rect x="7" y="2" width="1" height="1" fill="#FF004D" />
              <rect x="9" y="2" width="2" height="1" fill="#29ADFF" />
              <rect x="12" y="2" width="1" height="1" fill="#00E436" />
            </g>
          )}

          {has('diamond_halo') && (
            <g>
              {/* Secret Milestone (10 Trophies): Shimmering Diamond Halo */}
              <rect x="5" y="0" width="10" height="1" fill="#83E0FF" />
              <rect x="7" y="0" width="6" height="1" fill="#FFFFFF" />
              <rect x="4" y="1" width="1" height="1" fill="#29ADFF" />
              <rect x="15" y="1" width="1" height="1" fill="#29ADFF" />
              <rect x="5" y="2" width="10" height="1" fill="#29ADFF" />
              <rect x="8" y="2" width="4" height="1" fill="#FFFFFF" />
            </g>
          )}

          {has('legend_aura') && (
            <g className="animate-heart-idle">
              {/* Secret Milestone (15 Trophies): Sparkling Pixel Legend Aura */}
              <rect x="1" y="4" width="1" height="3" fill="#FFEC27" />
              <rect x="0" y="5" width="3" height="1" fill="#FFEC27" />
              <rect x="20" y="5" width="1" height="3" fill="#29ADFF" />
              <rect x="19" y="6" width="3" height="1" fill="#29ADFF" />
              <rect x="2" y="13" width="2" height="2" fill="#FF77A8" />
              <rect x="19" y="14" width="2" height="2" fill="#00E436" />
              <rect x="10" y="0" width="2" height="1" fill="#FFFFFF" />
            </g>
          )}

          {/* Tail */}
          {mood === 'sad' && !isActiveReaction ? (
            <g>
              <rect x="15" y="16" width="4" height="2" fill="#1D2B53" />
              <rect x="15" y="16" width="3" height="1" fill={colors.stripe} />
            </g>
          ) : (
            <g className={isActiveReaction ? 'animate-tail-wag' : 'animate-tail-sway'}>
              <rect x="15" y="14" width="3" height="3" fill="#1D2B53" />
              <rect x="17" y="11" width="3" height="4" fill="#1D2B53" />
              <rect x="18" y="9" width="2" height="2" fill="#1D2B53" />
              <rect x="16" y="15" width="2" height="1" fill={colors.fur} />
              <rect x="18" y="11" width="1" height="3" fill={colors.stripe} />
            </g>
          )}
        </g>
      )}
    </svg>
  );
}
