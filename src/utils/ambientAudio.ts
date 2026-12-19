/**
 * 100% Offline Procedural Web Audio Study Ambient Noise Engine.
 * Generates Rain, Brown Noise, Fireplace Crackle, and Soft Wind live in the browser
 * with zero audio files required (works in Airplane Mode!).
 */

export type AmbientSoundId = 'off' | 'rain' | 'brown' | 'fire' | 'wind';

export const AMBIENT_SOUNDS: { id: Exclude<AmbientSoundId, 'off'>; label: string }[] = [
  { id: 'rain', label: 'Rain' },
  { id: 'brown', label: 'Brown' },
  { id: 'fire', label: 'Fire' },
  { id: 'wind', label: 'Wind' },
];

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeNodes: AudioNode[] = [];
  private crackleTimer: number | null = null;
  private currentSound: AmbientSoundId = 'off';
  private volume = 0.45;
  private listeners = new Set<() => void>();

  public getState(): { sound: AmbientSoundId; volume: number } {
    return { sound: this.currentSound, volume: this.volume };
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    this.listeners.forEach((fn) => fn());
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private stopActiveNodes() {
    if (this.crackleTimer !== null) {
      window.clearInterval(this.crackleTimer);
      this.crackleTimer = null;
    }
    for (const node of this.activeNodes) {
      try {
        if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
          (node as AudioScheduledSourceNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    }
    this.activeNodes = [];
  }

  private createNoiseBuffer(
    ctx: AudioContext,
    type: 'white' | 'pink' | 'brown',
  ): AudioBuffer {
    const length = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    if (type === 'white') {
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    } else if (type === 'pink') {
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.963 * b1 + white * 0.2965164;
        b2 = 0.57 * b2 + white * 1.0526913;
        data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.16;
      }
    } else {
      // Smooth brownian noise
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.02 * white) / 1.02;
        data[i] = Math.max(-1, Math.min(1, lastOut * 3.2));
      }
    }

    return buffer;
  }

  public setVolume(nextVol: number) {
    this.volume = Math.max(0, Math.min(1, nextVol));
    if (this.ctx && this.masterGain && this.currentSound !== 'off') {
      this.masterGain.gain.setTargetAtTime(
        this.volume * 0.5,
        this.ctx.currentTime,
        0.06,
      );
    }
    this.emit();
  }

  public setSound(sound: AmbientSoundId) {
    if (sound === this.currentSound) {
      if (sound !== 'off') {
        // Clicking the currently active sound toggles it off
        this.stop();
      }
      return;
    }

    if (sound === 'off') {
      this.stop();
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.stopActiveNodes();
    this.currentSound = sound;

    if (sound === 'rain') {
      const src = ctx.createBufferSource();
      src.buffer = this.createNoiseBuffer(ctx, 'pink');
      src.loop = true;

      const highPass = ctx.createBiquadFilter();
      highPass.type = 'highpass';
      highPass.frequency.value = 420;

      const lowPass = ctx.createBiquadFilter();
      lowPass.type = 'lowpass';
      lowPass.frequency.value = 3200;

      src.connect(highPass);
      highPass.connect(lowPass);
      lowPass.connect(this.masterGain);
      src.start();
      this.activeNodes.push(src, highPass, lowPass);
    } else if (sound === 'brown') {
      const src = ctx.createBufferSource();
      src.buffer = this.createNoiseBuffer(ctx, 'brown');
      src.loop = true;

      const lowPass = ctx.createBiquadFilter();
      lowPass.type = 'lowpass';
      lowPass.frequency.value = 280;

      const boost = ctx.createGain();
      boost.gain.value = 1.4;

      src.connect(lowPass);
      lowPass.connect(boost);
      boost.connect(this.masterGain);
      src.start();
      this.activeNodes.push(src, lowPass, boost);
    } else if (sound === 'fire') {
      // Warm low hearth rumble
      const src = ctx.createBufferSource();
      src.buffer = this.createNoiseBuffer(ctx, 'brown');
      src.loop = true;

      const lowPass = ctx.createBiquadFilter();
      lowPass.type = 'lowpass';
      lowPass.frequency.value = 160;

      const rumbleGain = ctx.createGain();
      rumbleGain.gain.value = 1.25;

      src.connect(lowPass);
      lowPass.connect(rumbleGain);
      rumbleGain.connect(this.masterGain);
      src.start();
      this.activeNodes.push(src, lowPass, rumbleGain);

      // Gentle procedural wood crackle pops
      this.crackleTimer = window.setInterval(() => {
        if (!this.ctx || !this.masterGain || this.currentSound !== 'fire') return;
        if (Math.random() > 0.48) return;
        const popBuf = this.ctx.createBuffer(
          1,
          Math.floor(this.ctx.sampleRate * 0.015),
          this.ctx.sampleRate,
        );
        const d = popBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (d.length * 0.25));
        }
        const popSrc = this.ctx.createBufferSource();
        popSrc.buffer = popBuf;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1800 + Math.random() * 2200;
        const popGain = this.ctx.createGain();
        popGain.gain.value = 0.28 + Math.random() * 0.35;

        popSrc.connect(bp);
        bp.connect(popGain);
        popGain.connect(this.masterGain);
        popSrc.start();
      }, 210);
    } else if (sound === 'wind') {
      const src = ctx.createBufferSource();
      src.buffer = this.createNoiseBuffer(ctx, 'pink');
      src.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 480;
      bp.Q.value = 1.8;

      // Slow organic breeze swell via LFO
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.16;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 210;

      lfo.connect(lfoGain);
      lfoGain.connect(bp.frequency);

      src.connect(bp);
      bp.connect(this.masterGain);
      src.start();
      lfo.start();
      this.activeNodes.push(src, bp, lfo, lfoGain);
    }

    this.masterGain.gain.setTargetAtTime(
      this.volume * 0.5,
      ctx.currentTime,
      0.15,
    );
    this.emit();
  }

  public stop() {
    this.currentSound = 'off';
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
    }
    window.setTimeout(() => {
      if (this.currentSound === 'off') {
        this.stopActiveNodes();
      }
    }, 180);
    this.emit();
  }
}

export const ambientAudio = new AmbientAudioEngine();
