import { useEffect, useRef, useState } from 'react';
import { getSavedCatVariant } from './PixelCat';
import {
  createAutoDecoratedList,
  DECOR_CATALOG,
  DECOR_CATEGORIES,
  drawDecorationPixel,
  loadTreeDesign,
  renderTreeSceneToCanvas,
  STORY_SCALE,
  TREE_BASES,
  TREE_BGS,
  TREE_H,
  TREE_LIGHTS,
  TREE_STORAGE_KEY,
  TREE_STYLES,
  TREE_TOPPERS,
  TREE_W,
  type DecorCategory,
  type DecorId,
  type TreeDesignState,
} from './christmas/treeCatalog';

/**
 * 8-Bit Mini Christmas Tree Icon for the top-right header bar.
 */
export function PixelTreeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 11 11"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="w-3.5 h-3.5"
    >
      <rect x="5" y="0" width="1" height="1" fill="#FFEC27" />
      <rect x="4" y="1" width="3" height="2" fill="#008751" />
      <rect x="3" y="3" width="5" height="2" fill="#008751" />
      <rect x="2" y="5" width="7" height="2" fill="#008751" />
      <rect x="1" y="7" width="9" height="2" fill="#008751" />
      <rect x="4" y="4" width="1" height="1" fill="#FF004D" />
      <rect x="6" y="6" width="1" height="1" fill="#FFEC27" />
      <rect x="3" y="7" width="1" height="1" fill="#29ADFF" />
      <rect x="5" y="9" width="1" height="2" fill="#AB5236" />
    </svg>
  );
}

/**
 * Renders a crisp 16x16 pixel preview thumbnail of any decoration inside the palette button.
 */
function DecorThumb({ id }: { id: DecorId }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, 16, 16);
    ctx.imageSmoothingEnabled = false;
    drawDecorationPixel(ctx, id, 8, 8);
  }, [id]);

  return (
    <canvas
      ref={ref}
      width={16}
      height={16}
      style={{ imageRendering: 'pixelated' }}
      className="w-6 h-6 block"
      aria-hidden="true"
    />
  );
}

export default function ChristmasTreeStudio() {
  const [design, setDesign] = useState<TreeDesignState>(() => loadTreeDesign());
  const [panelTab, setPanelTab] = useState<'decor' | 'style'>('decor');
  const [decorCat, setDecorCat] = useState<DecorCategory>('ornaments');
  const [selectedDecor, setSelectedDecor] = useState<DecorId>('ball_red');
  const [eraseMode, setEraseMode] = useState<boolean>(false);
  const [confirmClear, setConfirmClear] = useState<boolean>(false);
  const [tick, setTick] = useState<number>(0);
  const [statusMsg, setStatusMsg] = useState<string>(
    'Tap anywhere on the tree to hang decorations, then Save Story!',
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const catVariant = getSavedCatVariant();

  // Persist design to localStorage automatically
  useEffect(() => {
    try {
      localStorage.setItem(TREE_STORAGE_KEY, JSON.stringify(design));
    } catch {
      // Ignore quota errors
    }
  }, [design]);

  // Gentle twinkling lights & falling snow animation tick (450ms)
  useEffect(() => {
    const id = window.setInterval(() => {
      setTick((t) => t + 1);
    }, 450);
    return () => window.clearInterval(id);
  }, []);

  // Redraw 180x320 crisp pixel-art Story preview whenever design or tick changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    renderTreeSceneToCanvas(ctx, design, catVariant, tick);
  }, [design, catVariant, tick]);

  function handleCanvasTap(e: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * TREE_W);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * TREE_H);
    setConfirmClear(false);

    if (eraseMode) {
      let bestIdx = -1;
      let bestDist = 14;
      design.decorations.forEach((d, idx) => {
        const dist = Math.hypot(d.x - x, d.y - y);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      if (bestIdx >= 0) {
        setDesign((prev) => ({
          ...prev,
          decorations: prev.decorations.filter((_, i) => i !== bestIdx),
        }));
        setStatusMsg('Removed decoration!');
      } else {
        setStatusMsg('Tap closer to a decoration to remove it.');
      }
      return;
    }

    // Clamp inside Story frame (keeps header & footer stamps clear)
    const clampedX = Math.max(12, Math.min(TREE_W - 12, x));
    const clampedY = Math.max(44, Math.min(276, y));

    setDesign((prev) => ({
      ...prev,
      decorations: [
        ...prev.decorations.slice(-59),
        {
          uid: `d-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          id: selectedDecor,
          x: clampedX,
          y: clampedY,
        },
      ],
    }));

    const label = DECOR_CATALOG.find((d) => d.id === selectedDecor)?.label ?? 'Decor';
    setStatusMsg(`Hung ${label}! (${Math.min(60, design.decorations.length + 1)}/60)`);
  }

  function handleUndo() {
    if (design.decorations.length === 0) return;
    setDesign((prev) => ({
      ...prev,
      decorations: prev.decorations.slice(0, -1),
    }));
    setStatusMsg('Undid last decoration.');
  }

  function handleAutoDecorate() {
    setConfirmClear(false);
    setEraseMode(false);
    setDesign((prev) => ({
      ...prev,
      decorations: createAutoDecoratedList(),
    }));
    setStatusMsg('Auto-decorated your tree with festive ornaments!');
  }

  function handleClearDecorations() {
    setConfirmClear(false);
    setDesign((prev) => ({
      ...prev,
      decorations: [],
    }));
    setStatusMsg('Cleared all ornaments — ready to decorate fresh!');
  }

  /**
   * Builds a razor-sharp 1080 x 1920 (9:16 Instagram/FB Story) PNG Blob via exact 6x pixel scaling.
   */
  async function generateStoryPngBlob(): Promise<Blob | null> {
    const lowCanvas = document.createElement('canvas');
    lowCanvas.width = TREE_W;
    lowCanvas.height = TREE_H;
    const lowCtx = lowCanvas.getContext('2d');
    if (!lowCtx) return null;
    renderTreeSceneToCanvas(lowCtx, design, catVariant, tick);

    const storyCanvas = document.createElement('canvas');
    storyCanvas.width = TREE_W * STORY_SCALE; // 1080px
    storyCanvas.height = TREE_H * STORY_SCALE; // 1920px
    const storyCtx = storyCanvas.getContext('2d');
    if (!storyCtx) return null;
    storyCtx.imageSmoothingEnabled = false;
    storyCtx.drawImage(
      lowCanvas,
      0,
      0,
      storyCanvas.width,
      storyCanvas.height,
    );

    return new Promise((resolve) => {
      storyCanvas.toBlob((blob) => resolve(blob), 'image/png');
    });
  }

  async function handleSaveStoryImage() {
    const blob = await generateStoryPngBlob();
    if (!blob) {
      setStatusMsg('Could not export image. Try again.');
      return;
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `picotask-xmas-story-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    setStatusMsg('Saved 1080×1920 (9:16) Story PNG to your device!');
  }

  async function handleShareStoryImage() {
    const blob = await generateStoryPngBlob();
    if (!blob) return;
    const file = new File([blob], 'picotask-xmas-story.png', {
      type: 'image/png',
    });

    if (
      typeof navigator !== 'undefined' &&
      'canShare' in navigator &&
      navigator.canShare?.({ files: [file] })
    ) {
      try {
        await navigator.share({
          title: 'My PicoTask Christmas Tree',
          text: design.caption || 'Merry Christmas!',
          files: [file],
        });
        setStatusMsg('Shared your Christmas Tree Story!');
        return;
      } catch {
        // User cancelled share sheet
        return;
      }
    }

    // Fallback to direct download if Web Share with files isn't supported
    await handleSaveStoryImage();
  }

  const visibleDecor = DECOR_CATALOG.filter((d) => d.category === decorCat);

  return (
    <div className="space-y-3">
      <section className="pixel-card p-3 sm:p-4 space-y-3">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-block bg-pico-red text-pico-cream border-2 border-pico-navy px-1.5 py-0.5 font-heading text-[7px] uppercase mb-1">
              9:16 Story Maker
            </span>
            <h2 className="font-heading text-xs sm:text-sm text-pico-navy uppercase">
              Mini Christmas Tree
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => void handleSaveStoryImage()}
              className="pixel-btn min-h-8 px-2.5 py-1 bg-pico-green text-pico-cream font-heading text-[7px] sm:text-[8px] uppercase"
            >
              Save Story
            </button>
            <button
              type="button"
              onClick={() => void handleShareStoryImage()}
              className="pixel-btn min-h-8 px-2.5 py-1 bg-pico-blue text-pico-navy font-heading text-[7px] sm:text-[8px] uppercase"
            >
              Share
            </button>
          </div>
        </div>

        {/* Fixed-height status strip */}
        <div className="h-5 flex items-center overflow-hidden">
          <p className="text-[11px] font-bold text-pico-navy truncate">
            &gt; {statusMsg}
          </p>
        </div>

        {/* Interactive 9:16 Story Tree Canvas + Side/Bottom Controls */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
          {/* 9:16 Story Preview Canvas */}
          <div className="w-[216px] sm:w-[225px] shrink-0 border-4 border-pico-navy bg-pico-navy shadow-[4px_4px_0px_#1D2B53] select-none">
            <canvas
              ref={canvasRef}
              width={TREE_W}
              height={TREE_H}
              onClick={handleCanvasTap}
              style={{ imageRendering: 'pixelated' }}
              className="w-full h-auto block cursor-crosshair touch-manipulation"
            />
          </div>

          {/* Right / Bottom Decorating Controls */}
          <div className="w-full flex-1 min-w-0 space-y-2.5">
            {/* Mode Switcher: [24 Ornaments] vs [Tree & Scene] */}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setPanelTab('decor')}
                className={`pixel-btn py-1.5 font-heading text-[8px] uppercase ${
                  panelTab === 'decor'
                    ? 'bg-pico-navy text-pico-cream'
                    : 'bg-pico-peach text-pico-navy'
                }`}
              >
                Ornaments ({design.decorations.length})
              </button>
              <button
                type="button"
                onClick={() => setPanelTab('style')}
                className={`pixel-btn py-1.5 font-heading text-[8px] uppercase ${
                  panelTab === 'style'
                    ? 'bg-pico-navy text-pico-cream'
                    : 'bg-pico-peach text-pico-navy'
                }`}
              >
                Tree &amp; Scene
              </button>
            </div>

            {panelTab === 'decor' ? (
              <div className="space-y-2.5">
                {/* 4 Ornament Category Tabs + Erase Toggle */}
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <div className="flex flex-wrap gap-1">
                    {DECOR_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setDecorCat(cat.id);
                          setEraseMode(false);
                        }}
                        className={`px-2 py-1 border-2 border-pico-navy font-heading text-[6px] sm:text-[7px] uppercase cursor-pointer ${
                          !eraseMode && decorCat === cat.id
                            ? 'bg-pico-green text-pico-cream'
                            : 'bg-pico-cream text-pico-navy'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setEraseMode((m) => !m);
                      setStatusMsg(
                        !eraseMode
                          ? 'Erase mode — tap any ornament on the tree to remove it.'
                          : 'Decorate mode — tap the tree to hang ornaments!',
                      );
                    }}
                    className={`px-2 py-1 border-2 border-pico-navy font-heading text-[6px] sm:text-[7px] uppercase cursor-pointer ${
                      eraseMode
                        ? 'bg-pico-red text-pico-cream'
                        : 'bg-pico-peach text-pico-navy'
                    }`}
                  >
                    Erase
                  </button>
                </div>

                {/* 6 Pixel Ornament Buttons for Active Category */}
                <div className="grid grid-cols-3 gap-1.5">
                  {visibleDecor.map((item) => {
                    const active = !eraseMode && selectedDecor === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedDecor(item.id);
                          setEraseMode(false);
                          setStatusMsg(`Selected ${item.label} — tap tree to place!`);
                        }}
                        className={`p-1.5 border-2 border-pico-navy flex flex-col items-center gap-0.5 cursor-pointer ${
                          active
                            ? 'bg-pico-navy text-pico-cream'
                            : 'bg-pico-cream text-pico-navy hover:bg-pico-peach'
                        }`}
                      >
                        <DecorThumb id={item.id} />
                        <span className="font-heading text-[6px] uppercase truncate max-w-full">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Story Caption Input */}
                <div>
                  <label
                    htmlFor="xmas-story-caption"
                    className="block font-heading text-[7px] uppercase text-pico-navy mb-1"
                  >
                    Story Banner Text:
                  </label>
                  <input
                    id="xmas-story-caption"
                    type="text"
                    maxLength={20}
                    value={design.caption}
                    onChange={(e) =>
                      setDesign((prev) => ({ ...prev, caption: e.target.value }))
                    }
                    placeholder="MERRY CHRISTMAS!"
                    className="pixel-input w-full px-2.5 py-1.5 text-sm text-pico-navy"
                  />
                </div>

                {/* Undo / Auto-Decorate / Clear */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <button
                    type="button"
                    disabled={design.decorations.length === 0}
                    onClick={handleUndo}
                    className="pixel-btn min-h-8 px-2.5 py-1 bg-pico-cream text-pico-navy font-heading text-[7px] uppercase disabled:opacity-40"
                  >
                    Undo
                  </button>
                  <button
                    type="button"
                    onClick={handleAutoDecorate}
                    className="pixel-btn min-h-8 px-2.5 py-1 bg-pico-orange text-pico-navy font-heading text-[7px] uppercase"
                  >
                    Auto-Fill
                  </button>

                  {!confirmClear ? (
                    <button
                      type="button"
                      onClick={() => setConfirmClear(true)}
                      className="pixel-btn min-h-8 px-2.5 py-1 bg-pico-red text-pico-cream font-heading text-[7px] uppercase"
                    >
                      Clear
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={handleClearDecorations}
                        className="pixel-btn min-h-8 px-2 py-1 bg-pico-red text-pico-cream font-heading text-[7px] uppercase"
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClear(false)}
                        className="pixel-btn min-h-8 px-2 py-1 bg-pico-cream text-pico-navy font-heading text-[7px] uppercase"
                      >
                        No
                      </button>
                    </>
                  )}
                </div>
              </div>
            ) : (
              /* Tree Style, Topper, Lights, Base & Story Scene */
              <div className="space-y-2">
                <div>
                  <span className="block font-heading text-[7px] uppercase text-pico-navy mb-1">
                    Background:
                  </span>
                  <div className="grid grid-cols-3 gap-1">
                    {TREE_BGS.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setDesign((p) => ({ ...p, bg: b.id }))}
                        className={`py-1 border-2 border-pico-navy font-heading text-[6px] uppercase cursor-pointer ${
                          design.bg === b.id
                            ? 'bg-pico-navy text-pico-cream'
                            : 'bg-pico-cream text-pico-navy'
                        }`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block font-heading text-[7px] uppercase text-pico-navy mb-1">
                    Tree Style:
                  </span>
                  <div className="grid grid-cols-5 gap-1">
                    {TREE_STYLES.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setDesign((p) => ({ ...p, treeStyle: t.id }))}
                        className={`py-1 border-2 border-pico-navy font-heading text-[6px] uppercase cursor-pointer ${
                          design.treeStyle === t.id
                            ? 'bg-pico-green text-pico-cream'
                            : 'bg-pico-cream text-pico-navy'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block font-heading text-[7px] uppercase text-pico-navy mb-1">
                    Topper:
                  </span>
                  <div className="grid grid-cols-3 gap-1">
                    {TREE_TOPPERS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setDesign((p) => ({ ...p, topper: t.id }))}
                        className={`py-1 border-2 border-pico-navy font-heading text-[6px] uppercase cursor-pointer ${
                          design.topper === t.id
                            ? 'bg-pico-orange text-pico-navy'
                            : 'bg-pico-cream text-pico-navy'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block font-heading text-[7px] uppercase text-pico-navy mb-1">
                    String Lights:
                  </span>
                  <div className="grid grid-cols-5 gap-1">
                    {TREE_LIGHTS.map((l) => (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => setDesign((p) => ({ ...p, lights: l.id }))}
                        className={`py-1 border-2 border-pico-navy font-heading text-[6px] uppercase cursor-pointer ${
                          design.lights === l.id
                            ? 'bg-pico-blue text-pico-navy'
                            : 'bg-pico-cream text-pico-navy'
                        }`}
                      >
                        {l.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block font-heading text-[7px] uppercase text-pico-navy mb-1">
                    Under Tree:
                  </span>
                  <div className="grid grid-cols-4 gap-1">
                    {TREE_BASES.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setDesign((p) => ({ ...p, base: b.id }))}
                        className={`py-1 border-2 border-pico-navy font-heading text-[6px] uppercase cursor-pointer ${
                          design.base === b.id
                            ? 'bg-pico-red text-pico-cream'
                            : 'bg-pico-cream text-pico-navy'
                        }`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
