import type { CatVariant } from '../PixelCat';

export type TreeBgId = 'hearth' | 'starry' | 'winter' | 'crimson' | 'sakura' | 'aurora';
export type TreeStyleId = 'classic' | 'snowy' | 'frosted' | 'pastel' | 'golden';
export type TopperId = 'star' | 'angel' | 'bow' | 'santa' | 'crown' | 'cat';
export type LightsId = 'warm' | 'rainbow' | 'ice' | 'tinsel' | 'none';
export type BaseId = 'gifts' | 'cat_gifts' | 'train' | 'snow';

export type DecorCategory = 'ornaments' | 'festive' | 'treats' | 'cute';

export type DecorId =
  // Ornaments (6)
  | 'ball_red'
  | 'ball_gold'
  | 'ball_blue'
  | 'ball_pink'
  | 'ball_green'
  | 'ball_disco'
  // Festive (6)
  | 'candy_cane'
  | 'gold_bell'
  | 'red_bow'
  | 'stocking'
  | 'snowflake'
  | 'holly'
  // Treats (6)
  | 'gingerbread'
  | 'donut'
  | 'cocoa'
  | 'cookie'
  | 'lollipop'
  | 'cupcake'
  // Cute (6)
  | 'mini_cat'
  | 'snowman'
  | 'teddy'
  | 'heart'
  | 'mini_gift'
  | 'sparkle';

export interface PlacedDecor {
  uid: string;
  id: DecorId;
  x: number; // 0..180 native pixel space
  y: number; // 0..320 native pixel space
}

export interface TreeDesignState {
  bg: TreeBgId;
  treeStyle: TreeStyleId;
  topper: TopperId;
  lights: LightsId;
  base: BaseId;
  caption: string;
  decorations: PlacedDecor[];
}

export interface DecorDef {
  id: DecorId;
  label: string;
  category: DecorCategory;
}

// Native 9:16 pixel buffer (scales cleanly 6x to 1080 x 1920 Instagram/FB Story PNG!)
export const TREE_W = 180;
export const TREE_H = 320;
export const STORY_SCALE = 6;

export const TREE_STORAGE_KEY = 'pico_xmas_tree_studio_v1';

export const TREE_BGS: { id: TreeBgId; label: string }[] = [
  { id: 'hearth', label: 'Hearth' },
  { id: 'starry', label: 'Starry' },
  { id: 'winter', label: 'Winter' },
  { id: 'crimson', label: 'Red' },
  { id: 'sakura', label: 'Sakura' },
  { id: 'aurora', label: 'Aurora' },
];

export const TREE_STYLES: { id: TreeStyleId; label: string }[] = [
  { id: 'classic', label: 'Pine' },
  { id: 'snowy', label: 'Snowy' },
  { id: 'frosted', label: 'Ice' },
  { id: 'pastel', label: 'Pink' },
  { id: 'golden', label: 'Gold' },
];

export const TREE_TOPPERS: { id: TopperId; label: string }[] = [
  { id: 'star', label: 'Star' },
  { id: 'angel', label: 'Angel' },
  { id: 'bow', label: 'Bow' },
  { id: 'santa', label: 'Santa' },
  { id: 'crown', label: 'Crown' },
  { id: 'cat', label: 'Cat' },
];

export const TREE_LIGHTS: { id: LightsId; label: string }[] = [
  { id: 'warm', label: 'Warm' },
  { id: 'rainbow', label: 'Rainbow' },
  { id: 'ice', label: 'Ice' },
  { id: 'tinsel', label: 'Tinsel' },
  { id: 'none', label: 'None' },
];

export const TREE_BASES: { id: BaseId; label: string }[] = [
  { id: 'cat_gifts', label: 'Cat+Gift' },
  { id: 'gifts', label: 'Gifts' },
  { id: 'train', label: 'Train' },
  { id: 'snow', label: 'Snow' },
];

export const DECOR_CATEGORIES: { id: DecorCategory; label: string }[] = [
  { id: 'ornaments', label: 'Balls' },
  { id: 'festive', label: 'Festive' },
  { id: 'treats', label: 'Treats' },
  { id: 'cute', label: 'Cute' },
];

export const DECOR_CATALOG: DecorDef[] = [
  // Ornaments
  { id: 'ball_red', label: 'Red', category: 'ornaments' },
  { id: 'ball_gold', label: 'Gold', category: 'ornaments' },
  { id: 'ball_blue', label: 'Blue', category: 'ornaments' },
  { id: 'ball_pink', label: 'Pink', category: 'ornaments' },
  { id: 'ball_green', label: 'Emerald', category: 'ornaments' },
  { id: 'ball_disco', label: 'Disco', category: 'ornaments' },
  // Festive
  { id: 'candy_cane', label: 'Cane', category: 'festive' },
  { id: 'gold_bell', label: 'Bell', category: 'festive' },
  { id: 'red_bow', label: 'Bow', category: 'festive' },
  { id: 'stocking', label: 'Sock', category: 'festive' },
  { id: 'snowflake', label: 'Flake', category: 'festive' },
  { id: 'holly', label: 'Holly', category: 'festive' },
  // Treats
  { id: 'gingerbread', label: 'Ginger', category: 'treats' },
  { id: 'donut', label: 'Donut', category: 'treats' },
  { id: 'cocoa', label: 'Cocoa', category: 'treats' },
  { id: 'cookie', label: 'Cookie', category: 'treats' },
  { id: 'lollipop', label: 'Pop', category: 'treats' },
  { id: 'cupcake', label: 'Cake', category: 'treats' },
  // Cute
  { id: 'mini_cat', label: 'Cat', category: 'cute' },
  { id: 'snowman', label: 'Snowy', category: 'cute' },
  { id: 'teddy', label: 'Bear', category: 'cute' },
  { id: 'heart', label: 'Heart', category: 'cute' },
  { id: 'mini_gift', label: 'Gift', category: 'cute' },
  { id: 'sparkle', label: 'Star', category: 'cute' },
];

export function createStarterTreeDesign(): TreeDesignState {
  return {
    bg: 'starry',
    treeStyle: 'snowy',
    topper: 'star',
    lights: 'warm',
    base: 'cat_gifts',
    caption: 'MERRY CHRISTMAS!',
    decorations: [
      { uid: 's1', id: 'ball_red', x: 82, y: 112 },
      { uid: 's2', id: 'gold_bell', x: 98, y: 122 },
      { uid: 's3', id: 'candy_cane', x: 74, y: 146 },
      { uid: 's4', id: 'gingerbread', x: 102, y: 152 },
      { uid: 's5', id: 'red_bow', x: 88, y: 170 },
      { uid: 's6', id: 'ball_blue', x: 64, y: 186 },
      { uid: 's7', id: 'mini_cat', x: 114, y: 188 },
      { uid: 's8', id: 'ball_gold', x: 80, y: 208 },
      { uid: 's9', id: 'stocking', x: 106, y: 214 },
      { uid: 's10', id: 'donut', x: 56, y: 222 },
      { uid: 's11', id: 'snowflake', x: 122, y: 222 },
    ],
  };
}

export function createAutoDecoratedList(): PlacedDecor[] {
  const spots: [number, number][] = [
    [88, 102],
    [80, 120],
    [100, 122],
    [72, 142],
    [91, 146],
    [109, 144],
    [65, 166],
    [84, 170],
    [104, 168],
    [118, 172],
    [58, 192],
    [76, 196],
    [95, 194],
    [114, 196],
    [52, 218],
    [70, 222],
    [89, 220],
    [108, 222],
    [126, 218],
  ];
  const ids = DECOR_CATALOG.map((d) => d.id);
  return spots.map(([x, y], i) => ({
    uid: `auto-${Date.now()}-${i}`,
    id: ids[Math.floor(Math.random() * ids.length)],
    x,
    y,
  }));
}

export function loadTreeDesign(): TreeDesignState {
  try {
    const raw = localStorage.getItem(TREE_STORAGE_KEY);
    if (!raw) return createStarterTreeDesign();
    const parsed = JSON.parse(raw) as Partial<TreeDesignState>;
    if (Array.isArray(parsed.decorations)) {
      return {
        bg: TREE_BGS.some((b) => b.id === parsed.bg) ? parsed.bg! : 'starry',
        treeStyle: TREE_STYLES.some((t) => t.id === parsed.treeStyle)
          ? parsed.treeStyle!
          : 'snowy',
        topper: TREE_TOPPERS.some((t) => t.id === parsed.topper)
          ? parsed.topper!
          : 'star',
        lights: TREE_LIGHTS.some((l) => l.id === parsed.lights)
          ? parsed.lights!
          : 'warm',
        base: TREE_BASES.some((b) => b.id === parsed.base)
          ? parsed.base!
          : 'cat_gifts',
        caption: typeof parsed.caption === 'string' ? parsed.caption : 'MERRY CHRISTMAS!',
        decorations: parsed.decorations,
      };
    }
  } catch {
    // Fallback
  }
  return createStarterTreeDesign();
}

// --- Crisp 8-Bit Canvas Pixel Renderer (Draws both live preview & 1080x1920 Story PNG) ---

function px(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

// Crisp 4x5 integer pixel bitmap font so canvas & 1080x1920 Story PNG text has zero browser blur!
const PIXEL_FONT_4X5: Record<string, string[]> = {
  A: ['0110', '1001', '1111', '1001', '1001'],
  B: ['1110', '1001', '1110', '1001', '1110'],
  C: ['0111', '1000', '1000', '1000', '0111'],
  D: ['1110', '1001', '1001', '1001', '1110'],
  E: ['1111', '1000', '1110', '1000', '1111'],
  F: ['1111', '1000', '1110', '1000', '1000'],
  G: ['0111', '1000', '1011', '1001', '0111'],
  H: ['1001', '1001', '1111', '1001', '1001'],
  I: ['111', '010', '010', '010', '111'],
  J: ['0011', '0001', '0001', '1001', '0110'],
  K: ['1001', '1010', '1100', '1010', '1001'],
  L: ['1000', '1000', '1000', '1000', '1111'],
  M: ['10001', '11011', '10101', '10001', '10001'],
  N: ['1001', '1101', '1011', '1001', '1001'],
  O: ['0110', '1001', '1001', '1001', '0110'],
  P: ['1110', '1001', '1110', '1000', '1000'],
  Q: ['0110', '1001', '1001', '1011', '0111'],
  R: ['1110', '1001', '1110', '1010', '1001'],
  S: ['0111', '1000', '0110', '0001', '1110'],
  T: ['111', '010', '010', '010', '010'],
  U: ['1001', '1001', '1001', '1001', '0110'],
  V: ['1001', '1001', '1001', '0110', '0110'],
  W: ['10001', '10001', '10101', '11011', '10001'],
  X: ['1001', '0110', '0110', '0110', '1001'],
  Y: ['1001', '1001', '0110', '0110', '0110'],
  Z: ['1111', '0010', '0100', '1000', '1111'],
  '0': ['0110', '1011', '1101', '1001', '0110'],
  '1': ['010', '110', '010', '010', '111'],
  '2': ['1110', '0001', '0110', '1000', '1111'],
  '3': ['1110', '0001', '0110', '0001', '1110'],
  '4': ['1001', '1001', '1111', '0001', '0001'],
  '5': ['1111', '1000', '1110', '0001', '1110'],
  '6': ['0111', '1000', '1110', '1001', '0110'],
  '7': ['1111', '0001', '0010', '0100', '0100'],
  '8': ['0110', '1001', '0110', '1001', '0110'],
  '9': ['0110', '1001', '0111', '0001', '1110'],
  '!': ['1', '1', '1', '0', '1'],
  '?': ['1110', '0001', '0110', '0000', '0100'],
  '.': ['0', '0', '0', '0', '1'],
  ',': ['00', '00', '00', '01', '10'],
  '-': ['000', '000', '111', '000', '000'],
  "'": ['1', '1', '0', '0', '0'],
  '&': ['0110', '1010', '0100', '1011', '0111'],
  ':': ['0', '1', '0', '1', '0'],
  '+': ['000', '010', '111', '010', '000'],
  '*': ['010', '111', '010', '000', '000'],
  ' ': ['00', '00', '00', '00', '00'],
};

function drawCenteredPixelText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  topY: number,
  color: string,
  scale = 1,
) {
  const clean = text.toUpperCase();
  const glyphs = clean.split('').map((ch) => PIXEL_FONT_4X5[ch] ?? PIXEL_FONT_4X5[' ']);
  const totalWidth =
    glyphs.reduce((sum, g) => sum + g[0].length * scale, 0) +
    Math.max(0, glyphs.length - 1) * scale;

  let cursorX = Math.round(centerX - totalWidth / 2);
  const startY = Math.round(topY);
  ctx.fillStyle = color;

  for (const glyph of glyphs) {
    for (let r = 0; r < glyph.length; r++) {
      const row = glyph[r];
      for (let c = 0; c < row.length; c++) {
        if (row[c] === '1') {
          ctx.fillRect(cursorX + c * scale, startY + r * scale, scale, scale);
        }
      }
    }
    cursorX += (glyph[0].length + 1) * scale;
  }
}

export function drawDecorationPixel(
  ctx: CanvasRenderingContext2D,
  id: DecorId,
  cx: number,
  cy: number,
) {
  const x = Math.round(cx);
  const y = Math.round(cy);

  // Helper for round pixel ornament ball
  const drawBall = (main: string, hi: string, dark: string) => {
    px(ctx, x - 1, y - 5, 2, 1, '#FFEC27'); // hook
    px(ctx, x - 3, y - 4, 6, 8, '#1D2B53');
    px(ctx, x - 4, y - 3, 8, 6, '#1D2B53');
    px(ctx, x - 2, y - 3, 4, 6, main);
    px(ctx, x - 3, y - 2, 6, 4, main);
    px(ctx, x - 2, y - 2, 2, 2, hi);
    px(ctx, x + 1, y + 1, 2, 2, dark);
  };

  switch (id) {
    case 'ball_red':
      drawBall('#FF004D', '#FF77A8', '#99002E');
      break;
    case 'ball_gold':
      drawBall('#FFA300', '#FFF3B0', '#B56300');
      break;
    case 'ball_blue':
      drawBall('#29ADFF', '#BAE6FD', '#1D4ED8');
      break;
    case 'ball_pink':
      drawBall('#FF77A8', '#FFE4EC', '#BE185D');
      break;
    case 'ball_green':
      drawBall('#00E436', '#BBF7D0', '#008751');
      break;
    case 'ball_disco':
      drawBall('#CBD5E1', '#FFFFFF', '#64748B');
      px(ctx, x - 2, y, 2, 1, '#FFFFFF');
      px(ctx, x + 1, y - 2, 2, 1, '#83E0FF');
      px(ctx, x, y + 1, 1, 1, '#FF77A8');
      break;
    case 'candy_cane':
      px(ctx, x - 3, y - 5, 6, 3, '#1D2B53');
      px(ctx, x, y - 4, 3, 9, '#1D2B53');
      px(ctx, x - 2, y - 4, 4, 2, '#FFFFFF');
      px(ctx, x + 1, y - 3, 2, 7, '#FFFFFF');
      px(ctx, x - 2, y - 4, 2, 2, '#FF004D');
      px(ctx, x + 1, y - 2, 2, 2, '#FF004D');
      px(ctx, x + 1, y + 2, 2, 2, '#FF004D');
      break;
    case 'gold_bell':
      px(ctx, x - 1, y - 5, 2, 1, '#FF004D');
      px(ctx, x - 3, y - 4, 6, 6, '#1D2B53');
      px(ctx, x - 4, y + 1, 8, 2, '#1D2B53');
      px(ctx, x - 2, y - 3, 4, 4, '#FFA300');
      px(ctx, x - 3, y + 1, 6, 1, '#FFEC27');
      px(ctx, x - 1, y - 2, 2, 2, '#FFF3B0');
      px(ctx, x - 1, y + 3, 2, 1, '#FFA300');
      break;
    case 'red_bow':
      px(ctx, x - 5, y - 3, 4, 5, '#1D2B53');
      px(ctx, x + 1, y - 3, 4, 5, '#1D2B53');
      px(ctx, x - 4, y - 2, 3, 3, '#FF004D');
      px(ctx, x + 1, y - 2, 3, 3, '#FF004D');
      px(ctx, x - 1, y - 2, 2, 3, '#FFEC27');
      px(ctx, x - 3, y + 2, 2, 3, '#B51748');
      px(ctx, x + 1, y + 2, 2, 3, '#B51748');
      break;
    case 'stocking':
      px(ctx, x - 2, y - 5, 5, 7, '#1D2B53');
      px(ctx, x - 4, y, 7, 4, '#1D2B53');
      px(ctx, x - 1, y - 4, 3, 2, '#FFFFFF');
      px(ctx, x - 1, y - 2, 3, 4, '#FF004D');
      px(ctx, x - 3, y + 1, 5, 2, '#FF004D');
      px(ctx, x - 3, y + 1, 2, 2, '#FFFFFF');
      break;
    case 'snowflake':
      px(ctx, x - 1, y - 4, 2, 8, '#FFFFFF');
      px(ctx, x - 4, y - 1, 8, 2, '#FFFFFF');
      px(ctx, x - 3, y - 3, 2, 2, '#83E0FF');
      px(ctx, x + 1, y - 3, 2, 2, '#83E0FF');
      px(ctx, x - 3, y + 1, 2, 2, '#83E0FF');
      px(ctx, x + 1, y + 1, 2, 2, '#83E0FF');
      break;
    case 'holly':
      px(ctx, x - 5, y - 2, 4, 3, '#008751');
      px(ctx, x + 1, y - 2, 4, 3, '#008751');
      px(ctx, x - 4, y - 1, 2, 1, '#00E436');
      px(ctx, x + 2, y - 1, 2, 1, '#00E436');
      px(ctx, x - 2, y - 2, 2, 2, '#FF004D');
      px(ctx, x, y - 2, 2, 2, '#FF004D');
      px(ctx, x - 1, y, 2, 2, '#FF004D');
      break;
    case 'gingerbread':
      px(ctx, x - 2, y - 5, 4, 4, '#AB5236');
      px(ctx, x - 4, y - 1, 8, 2, '#AB5236');
      px(ctx, x - 2, y, 4, 3, '#AB5236');
      px(ctx, x - 3, y + 3, 2, 2, '#AB5236');
      px(ctx, x + 1, y + 3, 2, 2, '#AB5236');
      px(ctx, x - 1, y - 4, 1, 1, '#FFFFFF');
      px(ctx, x + 1, y - 4, 1, 1, '#FFFFFF');
      px(ctx, x, y, 1, 1, '#FF004D');
      px(ctx, x, y + 2, 1, 1, '#00E436');
      break;
    case 'donut':
      px(ctx, x - 4, y - 3, 8, 6, '#1D2B53');
      px(ctx, x - 3, y - 4, 6, 8, '#1D2B53');
      px(ctx, x - 3, y - 2, 6, 4, '#FFA300');
      px(ctx, x - 2, y - 3, 4, 6, '#FF77A8');
      px(ctx, x - 1, y - 1, 2, 2, '#1D2B53'); // hole
      px(ctx, x - 2, y - 2, 1, 1, '#FFEC27');
      px(ctx, x + 1, y - 2, 1, 1, '#83E0FF');
      break;
    case 'cocoa':
      px(ctx, x - 3, y - 3, 6, 7, '#1D2B53');
      px(ctx, x + 3, y - 1, 2, 3, '#1D2B53');
      px(ctx, x - 2, y - 2, 4, 5, '#FF004D');
      px(ctx, x - 2, y - 3, 4, 2, '#FFFFFF'); // whipped cream
      px(ctx, x - 1, y - 5, 1, 2, '#FFF1E8');
      px(ctx, x + 1, y - 6, 1, 2, '#FFF1E8');
      break;
    case 'cookie':
      px(ctx, x - 3, y - 3, 6, 6, '#1D2B53');
      px(ctx, x - 2, y - 2, 4, 4, '#FFCCAA');
      px(ctx, x - 2, y - 1, 1, 1, '#5F574F');
      px(ctx, x + 1, y - 2, 1, 1, '#5F574F');
      px(ctx, x, y + 1, 1, 1, '#5F574F');
      break;
    case 'lollipop':
      px(ctx, x, y + 1, 1, 5, '#FFFFFF');
      px(ctx, x - 3, y - 4, 6, 6, '#1D2B53');
      px(ctx, x - 2, y - 3, 4, 4, '#FF77A8');
      px(ctx, x - 2, y - 2, 4, 1, '#FFFFFF');
      px(ctx, x - 1, y, 3, 1, '#FF004D');
      break;
    case 'cupcake':
      px(ctx, x - 3, y, 6, 4, '#1D2B53');
      px(ctx, x - 2, y, 4, 3, '#FFA300');
      px(ctx, x - 4, y - 3, 8, 3, '#FF77A8');
      px(ctx, x - 2, y - 5, 4, 2, '#FFF1E8');
      px(ctx, x - 1, y - 6, 2, 2, '#FF004D'); // cherry
      break;
    case 'mini_cat':
      px(ctx, x - 4, y - 3, 8, 6, '#1D2B53');
      px(ctx, x - 4, y - 5, 2, 2, '#1D2B53');
      px(ctx, x + 2, y - 5, 2, 2, '#1D2B53');
      px(ctx, x - 3, y - 2, 6, 4, '#FFA300');
      px(ctx, x - 3, y - 4, 1, 2, '#FFA300');
      px(ctx, x + 2, y - 4, 1, 2, '#FFA300');
      px(ctx, x - 2, y - 1, 1, 1, '#1D2B53');
      px(ctx, x + 1, y - 1, 1, 1, '#1D2B53');
      px(ctx, x - 1, y, 2, 1, '#FF77A8');
      break;
    case 'snowman':
      px(ctx, x - 2, y - 6, 4, 2, '#1D2B53'); // hat
      px(ctx, x - 2, y - 4, 4, 3, '#FFFFFF');
      px(ctx, x - 3, y - 1, 6, 4, '#FFFFFF');
      px(ctx, x - 2, y - 1, 4, 1, '#FF004D'); // scarf
      px(ctx, x, y - 3, 2, 1, '#FFA300'); // carrot nose
      break;
    case 'teddy':
      px(ctx, x - 4, y - 5, 2, 2, '#AB5236');
      px(ctx, x + 2, y - 5, 2, 2, '#AB5236');
      px(ctx, x - 3, y - 4, 6, 7, '#AB5236');
      px(ctx, x - 2, y - 1, 4, 3, '#FFCCAA');
      px(ctx, x - 2, y - 3, 1, 1, '#1D2B53');
      px(ctx, x + 1, y - 3, 1, 1, '#1D2B53');
      px(ctx, x - 1, y - 1, 2, 1, '#1D2B53');
      break;
    case 'heart':
      px(ctx, x - 4, y - 3, 3, 3, '#FF004D');
      px(ctx, x + 1, y - 3, 3, 3, '#FF004D');
      px(ctx, x - 4, y - 1, 8, 2, '#FF004D');
      px(ctx, x - 3, y + 1, 6, 2, '#FF004D');
      px(ctx, x - 1, y + 3, 2, 1, '#FF004D');
      px(ctx, x - 3, y - 2, 1, 1, '#FF77A8');
      break;
    case 'mini_gift':
      px(ctx, x - 4, y - 3, 8, 7, '#1D2B53');
      px(ctx, x - 3, y - 2, 6, 5, '#29ADFF');
      px(ctx, x - 1, y - 2, 2, 5, '#FFEC27');
      px(ctx, x - 3, y, 6, 1, '#FFEC27');
      px(ctx, x - 2, y - 4, 4, 1, '#FFEC27');
      break;
    case 'sparkle':
      px(ctx, x - 1, y - 4, 2, 8, '#FFEC27');
      px(ctx, x - 4, y - 1, 8, 2, '#FFEC27');
      px(ctx, x - 2, y - 2, 4, 4, '#FFF3B0');
      break;
  }
}

export function renderTreeSceneToCanvas(
  ctx: CanvasRenderingContext2D,
  design: TreeDesignState,
  catVariant: CatVariant,
  tick: number,
) {
  ctx.imageSmoothingEnabled = false;

  // 1. Background (180 x 320, 9:16 Story ratio!)
  if (design.bg === 'hearth') {
    px(ctx, 0, 0, TREE_W, 250, '#5C3A21');
    for (let x = 0; x < TREE_W; x += 20) {
      px(ctx, x, 0, 2, 250, '#4A2D18');
    }
    // Snowy window upper-left
    px(ctx, 16, 52, 40, 44, '#1D2B53');
    px(ctx, 19, 55, 34, 38, '#1D4ED8');
    px(ctx, 35, 55, 2, 38, '#FFF1E8');
    px(ctx, 19, 73, 34, 2, '#FFF1E8');
    px(ctx, 25, 62, 2, 2, '#FFFFFF');
    px(ctx, 44, 68, 2, 2, '#FFFFFF');
    // Warm wooden floor
    px(ctx, 0, 248, TREE_W, 72, '#8C5327');
    px(ctx, 0, 248, TREE_W, 3, '#3D220F');
    for (let y = 262; y < 320; y += 14) {
      px(ctx, 0, y, TREE_W, 1, '#6E3F1C');
    }
  } else if (design.bg === 'winter') {
    px(ctx, 0, 0, TREE_W, 120, '#3B82F6');
    px(ctx, 0, 120, TREE_W, 130, '#93C5FD');
    // Snow ground
    px(ctx, 0, 246, TREE_W, 74, '#EFF6FF');
    px(ctx, 0, 246, TREE_W, 4, '#FFFFFF');
    // Distant snowy pines
    px(ctx, 14, 200, 22, 48, '#1E6049');
    px(ctx, 148, 204, 24, 44, '#1E6049');
  } else if (design.bg === 'crimson') {
    px(ctx, 0, 0, TREE_W, 250, '#7F1D1D');
    for (let x = 0; x < TREE_W; x += 18) {
      px(ctx, x, 0, 6, 250, '#991B1B');
    }
    px(ctx, 0, 248, TREE_W, 72, '#451A03');
    px(ctx, 0, 248, TREE_W, 3, '#FFEC27');
  } else if (design.bg === 'sakura') {
    px(ctx, 0, 0, TREE_W, 120, '#FBCFE8');
    px(ctx, 0, 120, TREE_W, 130, '#FFE4EC');
    px(ctx, 0, 248, TREE_W, 72, '#FFF1F2');
    px(ctx, 0, 248, TREE_W, 4, '#FFFFFF');
  } else if (design.bg === 'aurora') {
    px(ctx, 0, 0, TREE_W, 250, '#0F172A');
    // Aurora green & purple pixel ribbons
    px(ctx, 0, 44, TREE_W, 24, '#065F46');
    px(ctx, 20, 56, 130, 18, '#10B981');
    px(ctx, 40, 74, 140, 14, '#7C3AED');
    px(ctx, 0, 246, TREE_W, 74, '#CBD5E1');
    px(ctx, 0, 246, TREE_W, 4, '#F8FAFC');
  } else {
    // Starry Night
    px(ctx, 0, 0, TREE_W, 250, '#131B36');
    px(ctx, 0, 150, TREE_W, 100, '#1D2B53');
    // Crescent moon
    px(ctx, 138, 48, 18, 18, '#FFEC27');
    px(ctx, 144, 44, 14, 14, '#131B36');
    // Snowy hills
    px(ctx, 0, 246, TREE_W, 74, '#E2E8F0');
    px(ctx, 0, 246, TREE_W, 4, '#FFFFFF');
  }

  // Drifting pixel snow / sparkles in sky
  for (let i = 0; i < 24; i++) {
    const sx = (i * 31 + 11) % (TREE_W - 6);
    const sy = ((i * 23 + tick * 2) % 242) + 4;
    px(
      ctx,
      sx,
      sy,
      i % 4 === 0 ? 2 : 1,
      i % 4 === 0 ? 2 : 1,
      i % 5 === 0 ? '#FFEC27' : '#FFFFFF',
    );
  }

  // 2. Story Top Banner Caption (100% Crisp Pixel Bitmap Font!)
  const captionText = (design.caption.trim() || 'MERRY CHRISTMAS!').toUpperCase();
  px(ctx, 12, 13, TREE_W - 24, 22, '#1D2B53');
  px(ctx, 14, 15, TREE_W - 28, 18, '#FFF1E8');
  px(ctx, 14, 15, TREE_W - 28, 2, '#FF004D');
  drawCenteredPixelText(ctx, captionText.slice(0, 22), TREE_W / 2, 22, '#1D2B53', 1);

  // 3. Tree Trunk & Foliage Palette
  const treePal =
    design.treeStyle === 'frosted'
      ? { dark: '#1E4E68', mid: '#38BDF8', light: '#BAE6FD', frost: '#FFFFFF' }
      : design.treeStyle === 'pastel'
        ? { dark: '#9D174D', mid: '#F472B6', light: '#FBCFE8', frost: '#FFF1F2' }
        : design.treeStyle === 'golden'
          ? { dark: '#92400E', mid: '#F59E0B', light: '#FDE68A', frost: '#FFFBEB' }
          : { dark: '#14532D', mid: '#008751', light: '#22C55E', frost: '#FFFFFF' };

  // Shadow under tree
  px(ctx, 32, 250, 116, 10, 'rgba(29,43,83,0.22)');

  // Wooden trunk
  px(ctx, 80, 228, 20, 28, '#1D2B53');
  px(ctx, 82, 228, 16, 26, '#7E2553');
  px(ctx, 84, 228, 8, 26, '#AB5236');

  // 5 Lush Layered Pixel Tree Tiers (Centered at x = 90, spanning y = 78..236)
  const tiers: { y: number; h: number; halfW: number }[] = [
    { y: 202, h: 34, halfW: 54 },
    { y: 170, h: 34, halfW: 45 },
    { y: 140, h: 32, halfW: 36 },
    { y: 112, h: 30, halfW: 27 },
    { y: 84, h: 30, halfW: 17 },
  ];

  for (const tier of tiers) {
    for (let row = 0; row < tier.h; row += 2) {
      const ratio = (row + 2) / tier.h;
      const hw = Math.max(4, Math.round(tier.halfW * (0.32 + 0.68 * ratio)));
      const yPos = tier.y + row;
      // Dark outline
      px(ctx, 90 - hw - 2, yPos, (hw + 2) * 2, 2, '#1D2B53');
      // Base foliage
      px(ctx, 90 - hw, yPos, hw * 2, 2, treePal.mid);
      // Right shadow side
      px(ctx, 90 + Math.round(hw * 0.2), yPos, Math.round(hw * 0.8), 2, treePal.dark);
      // Left highlight
      px(ctx, 90 - hw + 2, yPos, Math.max(2, Math.round(hw * 0.35)), 2, treePal.light);
    }
    // Snowy frosted branch tips for `'snowy'` or `'frosted'` styles
    if (design.treeStyle === 'snowy' || design.treeStyle === 'frosted') {
      px(ctx, 90 - tier.halfW, tier.y + tier.h - 4, 14, 3, treePal.frost);
      px(ctx, 90 + tier.halfW - 14, tier.y + tier.h - 4, 14, 3, treePal.frost);
      px(ctx, 90 - 8, tier.y + tier.h - 3, 16, 3, treePal.frost);
    }
  }

  // 4. String Lights / Garland
  if (design.lights !== 'none') {
    const bulbRows = [
      { y: 110, x1: 74, x2: 106 },
      { y: 138, x1: 64, x2: 116 },
      { y: 168, x1: 54, x2: 126 },
      { y: 198, x1: 45, x2: 135 },
      { y: 226, x1: 38, x2: 142 },
    ];
    const rainbowCols = ['#FF004D', '#FFEC27', '#29ADFF', '#00E436', '#FF77A8'];

    bulbRows.forEach((row, rIdx) => {
      if (design.lights === 'tinsel') {
        for (let bx = row.x1; bx <= row.x2; bx += 4) {
          const wave = ((bx + rIdx * 3) % 8 === 0) ? 2 : 0;
          px(ctx, bx, row.y + wave, 4, 3, (bx / 4) % 2 === 0 ? '#FFEC27' : '#FFF1E8');
        }
      } else {
        // Dark wire
        px(ctx, row.x1, row.y, row.x2 - row.x1, 1, '#1D2B53');
        let bIdx = 0;
        for (let bx = row.x1 + 3; bx <= row.x2 - 3; bx += 11) {
          const lit = (tick + bIdx + rIdx) % 3 !== 0;
          const col =
            design.lights === 'rainbow'
              ? rainbowCols[(bIdx + rIdx) % rainbowCols.length]
              : design.lights === 'ice'
                ? bIdx % 2 === 0
                  ? '#FFFFFF'
                  : '#83E0FF'
                : bIdx % 2 === 0
                  ? '#FFEC27'
                  : '#FFA300';
          if (lit) {
            px(ctx, bx - 1, row.y, 4, 4, col);
          } else {
            px(ctx, bx, row.y + 1, 2, 2, col);
          }
          bIdx++;
        }
      }
    });
  }

  // 5. Tree Topper (centered at x = 90, y = 76)
  if (design.topper === 'star') {
    px(ctx, 88, 60, 4, 24, '#FFEC27');
    px(ctx, 78, 70, 24, 4, '#FFEC27');
    px(ctx, 84, 66, 12, 12, '#FFA300');
    px(ctx, 86, 68, 8, 8, '#FFF3B0');
  } else if (design.topper === 'angel') {
    px(ctx, 82, 66, 16, 8, '#FFFFFF'); // wings
    px(ctx, 86, 60, 8, 8, '#FFCCAA'); // head
    px(ctx, 86, 57, 8, 2, '#FFEC27'); // halo
    px(ctx, 85, 68, 10, 14, '#FFF1E8'); // gown
  } else if (design.topper === 'bow') {
    px(ctx, 74, 66, 14, 12, '#FF004D');
    px(ctx, 92, 66, 14, 12, '#FF004D');
    px(ctx, 86, 68, 8, 8, '#FFEC27');
    px(ctx, 78, 78, 6, 10, '#B51748');
    px(ctx, 96, 78, 6, 10, '#B51748');
  } else if (design.topper === 'santa') {
    px(ctx, 78, 76, 24, 6, '#FFFFFF');
    px(ctx, 80, 66, 18, 10, '#FF004D');
    px(ctx, 86, 60, 14, 6, '#FF004D');
    px(ctx, 98, 62, 6, 6, '#FFFFFF');
  } else if (design.topper === 'crown') {
    px(ctx, 78, 72, 24, 10, '#FFA300');
    px(ctx, 78, 64, 5, 8, '#FFEC27');
    px(ctx, 87, 62, 6, 10, '#FFEC27');
    px(ctx, 97, 64, 5, 8, '#FFEC27');
    px(ctx, 88, 75, 4, 4, '#FF004D');
  } else if (design.topper === 'cat') {
    px(ctx, 80, 66, 20, 16, '#1D2B53');
    px(ctx, 80, 60, 5, 6, '#1D2B53');
    px(ctx, 95, 60, 5, 6, '#1D2B53');
    px(ctx, 82, 68, 16, 12, '#FFA300');
    px(ctx, 82, 62, 3, 6, '#FFA300');
    px(ctx, 95, 62, 3, 6, '#FFA300');
    px(ctx, 85, 72, 2, 2, '#1D2B53');
    px(ctx, 93, 72, 2, 2, '#1D2B53');
    px(ctx, 89, 75, 2, 2, '#FF77A8');
  }

  // 6. User-Placed Decorations!
  for (const dec of design.decorations) {
    drawDecorationPixel(ctx, dec.id, dec.x, dec.y);
  }

  // 7. Tree Base / Gifts / Streak Cat
  if (design.base === 'gifts' || design.base === 'cat_gifts') {
    // Red gift left
    px(ctx, 42, 244, 24, 20, '#1D2B53');
    px(ctx, 44, 246, 20, 16, '#FF004D');
    px(ctx, 52, 246, 4, 16, '#FFEC27');
    px(ctx, 44, 252, 20, 4, '#FFEC27');
    // Blue gift right
    px(ctx, 114, 246, 24, 18, '#1D2B53');
    px(ctx, 116, 248, 20, 14, '#29ADFF');
    px(ctx, 124, 248, 4, 14, '#FFFFFF');
    // Green gift center-left
    px(ctx, 64, 252, 18, 14, '#1D2B53');
    px(ctx, 66, 254, 14, 10, '#00E436');
    px(ctx, 72, 254, 2, 10, '#FF004D');

    if (design.base === 'cat_gifts') {
      const fur =
        catVariant === 'ginger'
          ? '#FFA300'
          : catVariant === 'tuxedo'
            ? '#2B3654'
            : catVariant === 'cream'
              ? '#FFF1E8'
              : '#7E7872';
      // Cute sitting Streak Cat beside the presents!
      px(ctx, 88, 242, 22, 24, '#1D2B53');
      px(ctx, 88, 236, 5, 6, '#1D2B53');
      px(ctx, 105, 236, 5, 6, '#1D2B53');
      px(ctx, 90, 244, 18, 20, fur);
      px(ctx, 90, 238, 3, 6, fur);
      px(ctx, 105, 238, 3, 6, fur);
      px(ctx, 93, 249, 2, 2, '#1D2B53');
      px(ctx, 103, 249, 2, 2, '#1D2B53');
      px(ctx, 98, 252, 2, 2, '#FF77A8');
      px(ctx, 91, 256, 16, 3, '#FF004D'); // red scarf
    }
  } else if (design.base === 'train') {
    // Holiday toy train
    px(ctx, 44, 248, 34, 16, '#1D2B53');
    px(ctx, 46, 250, 30, 12, '#FF004D');
    px(ctx, 48, 242, 8, 8, '#1D2B53'); // smokestack
    px(ctx, 82, 250, 26, 14, '#008751');
    px(ctx, 112, 250, 24, 14, '#29ADFF');
    [52, 68, 90, 102, 120, 130].forEach((wx) => {
      px(ctx, wx, 262, 5, 5, '#FFEC27');
    });
  } else {
    // Snow skirt
    px(ctx, 44, 248, 92, 12, '#FFFFFF');
    px(ctx, 48, 256, 84, 4, '#FF004D');
  }

  // 8. Story Footer Stamp (100% Crisp Pixel Bitmap Font!)
  px(ctx, 22, 286, TREE_W - 44, 18, '#1D2B53');
  px(ctx, 24, 288, TREE_W - 48, 14, '#FFCCAA');
  drawCenteredPixelText(ctx, 'PICOTASK * XMAS TREE', TREE_W / 2, 293, '#1D2B53', 1);
}
