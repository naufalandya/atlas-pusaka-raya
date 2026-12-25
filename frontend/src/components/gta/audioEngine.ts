// Web Audio API Synthesizers for GTA Jakarta 3D
import { RadioStation } from './types';
import { MesinMusik } from './musicEngine';
import { API_ORIGIN } from '../../lib/apiBase';

export class GtaAudioEngine {
  private ctx: AudioContext | null = null;
  private engineOsc: OscillatorNode | null = null;
  private engineSubOsc: OscillatorNode | null = null;
  private engineHarmoOsc: OscillatorNode | null = null;
  private engineWhineOsc: OscillatorNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private engineFormantFilter: BiquadFilterNode | null = null;
  private engineGain: GainNode | null = null;
  private currentRpm: number = 44;
  private engineUpdateCounter: number = 0;
  private musik: MesinMusik | null = null;
  private currentStation: RadioStation = 'slendro';
  private isRadioActive: boolean = true;

  public init() {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!this.ctx && AudioCtx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      if (this.ctx && !this.musik) {
        this.musik = new MesinMusik(this.ctx);
        this.musik.setStasiun(this.currentStation);
        if (this.isRadioActive) this.musik.mulai();
      }
    } catch (_) {}
  }

  public getContext(): AudioContext | null {
    if (!this.ctx) this.init();
    return this.ctx;
  }

  public setRadioStation(station: RadioStation) {
    this.currentStation = station;
    this.musik?.setStasiun(station);
  }

  public toggleRadio(isPlaying: boolean) {
    this.isRadioActive = isPlaying;
    this.init();
    if (isPlaying) this.musik?.mulai();
    else this.musik?.berhenti();
  }

  public playSfx(
    type:
      | 'horn'
      | 'jump'
      | 'quest'
      | 'coin'
      | 'crash'
      | 'drift'
      | 'prop_hit'
      | 'step'
      | 'boing'
      | 'boost'
      | 'speed_boost'
      | 'chime'
      | 'dialogue'
      | 'tire_slip'
      | 'elevator'
      | 'engine_start'
      | 'portal_warp'
  ) {
    try {
      this.init();
      const ctx = this.ctx;
      if (!ctx) return;

      if (type === 'speed_boost') type = 'boost';

      if (type === 'horn') {
        // Dual-tone realistic car horn (F4 + A4 harmonized chords through acoustic body filter)
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc1.type = 'sawtooth';
        osc2.type = 'sawtooth';
        osc1.frequency.setValueAtTime(349.23, ctx.currentTime); // F4
        osc2.frequency.setValueAtTime(440.00, ctx.currentTime); // A4

        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(820, ctx.currentTime);
        filter.Q.setValueAtTime(1.8, ctx.currentTime);

        gain.gain.setValueAtTime(0.20, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.42);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 0.45);
        osc2.stop(ctx.currentTime + 0.45);
      } else if (type === 'coin') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(987.77, ctx.currentTime);
        osc.frequency.setValueAtTime(1318.51, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === 'quest') {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
          gain.gain.setValueAtTime(0.14, ctx.currentTime + idx * 0.1);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 0.28);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + idx * 0.1);
          osc.stop(ctx.currentTime + idx * 0.1 + 0.3);
        });
      } else if (type === 'jump') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.24);
      } else if (type === 'step') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(110, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(55, ctx.currentTime + 0.06);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } else if (type === 'boing') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(260, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(780, ctx.currentTime + 0.35);
        gain.gain.setValueAtTime(0.16, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.38);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      } else if (type === 'boost') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(720, ctx.currentTime + 0.45);
        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.52);
      } else if (type === 'drift') {
        const node = ctx.createBufferSource();
        const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.15, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < buffer.length; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        node.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1200, ctx.currentTime);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
        node.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        node.start();
      } else if (type === 'crash') {
        const node = ctx.createBufferSource();
        const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.35, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < buffer.length; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        node.buffer = buffer;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.24, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
        node.connect(gain);
        gain.connect(ctx.destination);
        node.start();
      } else if (type === 'prop_hit') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.16);
      } else if (type === 'chime') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1174.66, ctx.currentTime);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.42);
      } else if (type === 'dialogue') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.setValueAtTime(660, ctx.currentTime + 0.05);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.14);
      } else if (type === 'portal_warp') {
        const freqs = [110, 164.81, 220, 329.63, 659.25];
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(f, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(f * 1.45, ctx.currentTime + 1.8);
          gain.gain.setValueAtTime(0.001, ctx.currentTime);
          gain.gain.linearRampToValueAtTime(0.065 / (idx + 1), ctx.currentTime + 0.15);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.2);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 2.3);
        });
      } else if (type === 'elevator') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(260, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(520, ctx.currentTime + 0.8);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.85);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.9);
      } else if (type === 'engine_start') {
        // Realistic car starter cranking: rhythmic starter motor compression chugs + ignition vroom!
        const starterOsc = ctx.createOscillator();
        const starterGain = ctx.createGain();
        starterOsc.type = 'sawtooth';
        starterOsc.frequency.setValueAtTime(42, ctx.currentTime);
        starterOsc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.45);

        starterGain.gain.setValueAtTime(0.001, ctx.currentTime);
        starterGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.1);
        starterGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);

        starterOsc.connect(starterGain);
        starterGain.connect(ctx.destination);
        starterOsc.start();
        starterOsc.stop(ctx.currentTime + 0.58);
      }
    } catch (_) {}
  }

  /** Dipertahankan untuk pemanggil lama. Radio kini diurus MesinMusik; ini
   *  hanya membunyikan satu not tunggal. */
  public playRadioNote(freq: number) {
    try {
      this.init();
      const ctx = this.ctx;
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.035, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } catch (_) {}
  }

  private proklamasiAudioElement: HTMLAudioElement | null = null;

  public playProklamasiSpeech() {
    try {
      this.playSfx('quest');

      // Stop previous instance if already playing
      if (this.proklamasiAudioElement) {
        this.proklamasiAudioElement.pause();
        this.proklamasiAudioElement.currentTime = 0;
      }

      // Authentic historical recording of Bung Karno reading Proklamasi 1945
      const primaryUrl = `${API_ORIGIN}/storage/audio/proklamasi_sukarno_asli.ogg`;
      const fallbackUrl = '/audio/proklamasi_sukarno_asli.ogg';

      const audio = new Audio();
      this.proklamasiAudioElement = audio;

      audio.src = primaryUrl;
      audio.volume = 0.95;

      audio.onerror = () => {
        // Fallback to local public file
        audio.src = fallbackUrl;
        audio.play().catch(() => {
          // Ultimate fallback to Web Speech Synthesis if media formats unavailable
          if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const speech = new SpeechSynthesisUtterance(
              "PROKLAMASI. Kami bangsa Indonesia dengan ini menjatakan Kemerdekaan Indonesia. Hal-hal jang mengenai pemindahan kekuasaan dan lain-lain, diselenggarakan dengan cara seksama dan dalam tempo yang sesingkat-singkatnya. Djakarta, hari 17 bulan 8 tahun 05. Atas nama bangsa Indonesia, Soekarno, Hatta."
            );
            speech.lang = 'id-ID';
            speech.rate = 0.88;
            window.speechSynthesis.speak(speech);
          }
        });
      };

      audio.play().catch((err) => {
        console.warn('Auto-play blocked or failed, retrying fallback:', err);
        audio.src = fallbackUrl;
        audio.play().catch(() => {});
      });
    } catch (_) {}
  }

  public stopProklamasiSpeech() {
    if (this.proklamasiAudioElement) {
      this.proklamasiAudioElement.pause();
      this.proklamasiAudioElement.currentTime = 0;
    }
  }

  /**
   * Immediately stops/silences vehicle combustion engine audio when exiting or on-foot
   */
  public stopEngineSound() {
    try {
      if (this.engineGain && this.ctx) {
        this.engineGain.gain.setTargetAtTime(0.00001, this.ctx.currentTime, 0.04);
      }
      this.currentRpm = 44;
    } catch (_) {}
  }

  /**
   * Realistic Sports Car Throaty Combustion Synthesizer (Zero Shrill / Nyaring).
   * Features:
   * 1. Low-frequency deep muscle purr (44Hz idle up to 165Hz high gear).
   * 2. Realistic 4-speed gearbox progression with natural RPM drops during gear shifts.
   * 3. Warm acoustic lowpass muffler filtering (200Hz - 480Hz) eliminating all high-pitched buzzing.
   * 4. Deep sub-bass cylinder thump (22Hz - 82Hz) & 95Hz exhaust chamber resonance.
   */
  public updateEngineSound(speed: number, isThrottling: boolean, inVehicle: boolean = true) {
    try {
      if (!inVehicle) {
        this.stopEngineSound();
        return;
      }
      this.engineUpdateCounter++;
      if (this.engineUpdateCounter % 2 !== 0) return;

      if (!this.engineOsc || !this.engineFilter || !this.engineGain) {
        this.setupEngineSound();
      }
      if (
        this.engineOsc &&
        this.engineSubOsc &&
        this.engineHarmoOsc &&
        this.engineWhineOsc &&
        this.engineFilter &&
        this.engineFormantFilter &&
        this.engineGain &&
        this.ctx
      ) {
        const absSpd = Math.abs(speed);
        const kmh = absSpd * 95;

        // Realistic 4-Speed Gearbox Progression (Deep Sports Car Curve)
        let baseRpm = 44; // Deep 800 RPM idle rumble in Hz
        if (kmh < 0.5) {
          baseRpm = isThrottling ? 65 : 44;
        } else if (kmh < 22) {
          // Gear 1: 0 - 22 km/h (Deep launch)
          const gProgress = kmh / 22;
          baseRpm = 46 + gProgress * 64; // 46Hz -> 110Hz
        } else if (kmh < 48) {
          // Gear 2: 22 - 48 km/h (Shift drop & pull)
          const gProgress = (kmh - 22) / 26;
          baseRpm = 62 + gProgress * 63; // 62Hz -> 125Hz
        } else if (kmh < 78) {
          // Gear 3: 48 - 78 km/h
          const gProgress = (kmh - 48) / 30;
          baseRpm = 76 + gProgress * 66; // 76Hz -> 142Hz
        } else {
          // Gear 4: 78+ km/h (High speed cruise)
          const gProgress = Math.min(1.0, (kmh - 78) / 35);
          baseRpm = 92 + gProgress * 70; // 92Hz -> 162Hz
        }

        if (isThrottling) {
          baseRpm += 8; // Throttle torque load
        }

        // Smooth acoustic inertia (prevents abrupt jumping)
        this.currentRpm += (baseRpm - this.currentRpm) * 0.16;

        const t = this.ctx.currentTime;
        // 1. Primary Low-End Combustion Pulse (44Hz to 165Hz)
        this.engineOsc.frequency.setTargetAtTime(this.currentRpm, t, 0.04);

        // 2. Sub-Bass Cylinder Thump (Deep 22Hz to 82Hz sub-octave)
        this.engineSubOsc.frequency.setTargetAtTime(this.currentRpm * 0.5, t, 0.04);

        // 3. Dual Exhaust Acoustic Phase Chorus (Warm mechanical pulsation)
        this.engineHarmoOsc.frequency.setTargetAtTime(this.currentRpm * 1.004, t, 0.04);

        // 4. Low Intake Resonance (Warm 2x overtone)
        this.engineWhineOsc.frequency.setTargetAtTime(this.currentRpm * 2.0, t, 0.05);

        // 5. Warm Lowpass Muffler Filter (200Hz idle to 480Hz full throttle - strips all shrill highs!)
        const mufflerCutoff = 190 + (this.currentRpm - 44) * 2.4 + (isThrottling ? 110 : 0);
        this.engineFilter.frequency.setTargetAtTime(mufflerCutoff, t, 0.05);

        // 6. Deep Body Resonator (Centered at 95Hz to 125Hz with muscular punch)
        const resonatorFreq = 85 + (this.currentRpm - 44) * 0.45;
        this.engineFormantFilter.frequency.setTargetAtTime(resonatorFreq, t, 0.05);

        // 7. Master Throttle Gain
        const targetGain = isThrottling ? 0.14 : (kmh > 1.0 ? 0.08 : 0.035);
        this.engineGain.gain.setTargetAtTime(targetGain, t, 0.05);
      }
    } catch (_) {}
  }

  public setupEngineSound(): { osc: OscillatorNode; gain: GainNode } | null {
    try {
      this.init();
      const ctx = this.ctx;
      if (!ctx) return null;

      // 1. Primary Low-End Combustion Pulse (Sawtooth through warm muffler)
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(44, ctx.currentTime);

      // 2. Sub-Bass Cylinder Thump (Deep Triangle sub-octave)
      const subOsc = ctx.createOscillator();
      subOsc.type = 'triangle';
      subOsc.frequency.setValueAtTime(22, ctx.currentTime);

      // 3. Dual Exhaust Pulse Chorus (Triangle for soft mechanical purr)
      const harmoOsc = ctx.createOscillator();
      harmoOsc.type = 'triangle';
      harmoOsc.frequency.setValueAtTime(44.2, ctx.currentTime);

      // 4. Low Intake Body Resonance (Warm Sine)
      const whineOsc = ctx.createOscillator();
      whineOsc.type = 'sine';
      whineOsc.frequency.setValueAtTime(88, ctx.currentTime);

      // 5. Warm Lowpass Muffler Filter (Gentle slope, cuts all shrill buzzing above 500-600Hz)
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(220, ctx.currentTime);
      filter.Q.setValueAtTime(1.1, ctx.currentTime);

      // 6. Exhaust Chamber Resonator (+4dB warm bass punch around 95Hz)
      const formantFilter = ctx.createBiquadFilter();
      formantFilter.type = 'peaking';
      formantFilter.frequency.setValueAtTime(95, ctx.currentTime);
      formantFilter.Q.setValueAtTime(1.8, ctx.currentTime);
      formantFilter.gain.setValueAtTime(4.0, ctx.currentTime);

      // 7. Subtle Intake Level
      const whineGain = ctx.createGain();
      whineGain.gain.setValueAtTime(0.04, ctx.currentTime);

      // 8. Master Engine Volume Gain
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);

      // Audio Routing:
      // osc, subOsc, harmoOsc -> filter -> formantFilter -> masterGain -> output
      // whineOsc -> whineGain -> formantFilter -> masterGain -> output
      osc.connect(filter);
      subOsc.connect(filter);
      harmoOsc.connect(filter);
      filter.connect(formantFilter);

      whineOsc.connect(whineGain);
      whineGain.connect(formantFilter);

      formantFilter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      subOsc.start();
      harmoOsc.start();
      whineOsc.start();

      this.engineOsc = osc;
      this.engineSubOsc = subOsc;
      this.engineHarmoOsc = harmoOsc;
      this.engineWhineOsc = whineOsc;
      this.engineFilter = filter;
      this.engineFormantFilter = formantFilter;
      this.engineGain = gain;
      return { osc, gain };
    } catch (_) {
      return null;
    }
  }

  public dispose() {
    try {
      this.musik?.lepas();
      this.musik = null;
      if (this.engineOsc) {
        this.engineOsc.stop();
        this.engineOsc.disconnect();
      }
      if (this.engineSubOsc) {
        this.engineSubOsc.stop();
        this.engineSubOsc.disconnect();
      }
      if (this.engineHarmoOsc) {
        this.engineHarmoOsc.stop();
        this.engineHarmoOsc.disconnect();
      }
      if (this.engineWhineOsc) {
        this.engineWhineOsc.stop();
        this.engineWhineOsc.disconnect();
      }
      if (this.engineFilter) {
        this.engineFilter.disconnect();
      }
      if (this.engineFormantFilter) {
        this.engineFormantFilter.disconnect();
      }
      if (this.engineGain) {
        this.engineGain.disconnect();
      }
      if (this.ctx) {
        this.ctx.close();
      }
    } catch (_) {}
  }
}

export const gtaAudio = new GtaAudioEngine();
