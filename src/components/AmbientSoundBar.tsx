import { useEffect, useState } from 'react';
import {
  AMBIENT_SOUNDS,
  ambientAudio,
  type AmbientSoundId,
} from '../utils/ambientAudio';

/**
 * 100% Offline Procedural Study Ambient Noise Deck for the Clock tab.
 * Stays independent of the timer & continues playing across tabs until turned OFF.
 */
export default function AmbientSoundBar() {
  const [sound, setSound] = useState<AmbientSoundId>(
    () => ambientAudio.getState().sound,
  );
  const [volume, setVolume] = useState<number>(
    () => ambientAudio.getState().volume,
  );

  useEffect(() => {
    return ambientAudio.subscribe(() => {
      const next = ambientAudio.getState();
      setSound(next.sound);
      setVolume(next.volume);
    });
  }, []);

  return (
    <section
      aria-label="Offline Study Ambient Noise"
      className="pixel-card p-3.5 sm:p-4 space-y-2.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-heading text-[10px] sm:text-xs text-pico-navy uppercase">
            Study Ambience
          </h3>
          <p className="text-xs text-pico-gray">
            100% offline focus noise (plays across tabs)
          </p>
        </div>

        <span
          className={`border-2 border-pico-navy px-2 py-0.5 font-heading text-[8px] uppercase ${
            sound === 'off'
              ? 'bg-pico-peach text-pico-navy'
              : 'bg-pico-green text-pico-cream'
          }`}
        >
          {sound === 'off' ? 'OFF' : `ON: ${sound}`}
        </span>
      </div>

      {/* 4 Soundscape Buttons + OFF */}
      <div className="grid grid-cols-5 gap-1.5">
        {AMBIENT_SOUNDS.map((item) => {
          const active = sound === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => ambientAudio.setSound(item.id)}
              className={`pixel-btn min-h-9 px-1 py-1.5 font-heading text-[7px] sm:text-[8px] uppercase ${
                active
                  ? 'bg-pico-blue text-pico-navy'
                  : 'bg-pico-cream text-pico-navy'
              }`}
            >
              {item.label}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => ambientAudio.stop()}
          className={`pixel-btn min-h-9 px-1 py-1.5 font-heading text-[7px] sm:text-[8px] uppercase ${
            sound === 'off'
              ? 'bg-pico-navy text-pico-cream'
              : 'bg-pico-red text-pico-cream'
          }`}
        >
          Off
        </button>
      </div>

      {/* Volume Slider */}
      <div className="flex items-center gap-2.5 pt-1">
        <span className="font-heading text-[7px] uppercase text-pico-navy shrink-0">
          Vol:
        </span>
        <input
          type="range"
          min={5}
          max={100}
          value={Math.round(volume * 100)}
          onChange={(e) => ambientAudio.setVolume(Number(e.target.value) / 100)}
          aria-label="Ambient sound volume"
          className="flex-1 accent-pico-green cursor-pointer"
        />
        <span className="font-heading text-[8px] text-pico-navy tabular-nums w-9 text-right">
          {Math.round(volume * 100)}%
        </span>
      </div>
    </section>
  );
}
