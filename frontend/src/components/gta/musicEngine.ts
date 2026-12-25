import { RadioStation } from './types';

/* ==========================================================================
   MESIN MUSIK RADIO

   Versi sebelumnya adalah satu `setInterval` tiap 450 ms yang memainkan satu
   gelombang segitiga telanjang, menaiki tangga nada enam not secara berurutan,
   selamanya. Tidak ada ritme, tidak ada bas, tidak ada jeda, tidak ada frasa —
   hanya tangga nada naik tanpa henti. Itu sebabnya terdengar memusingkan.

   Mesin ini menggantinya dengan pengurutan nyata:

   - Penjadwal lookahead berbasis waktu AudioContext, bukan setInterval per
     not. Satu frame yang sibuk tidak lagi membuat ketukan meleset.
   - Pola 16 langkah dengan JEDA, frasa empat birama, dan variasi A/B, jadi
     musiknya punya bentuk dan tidak terdengar seperti alarm.
   - Laras slendro yang sebenarnya untuk stasiun gamelan (lima langkah ~240
     sen), bukan pentatonik mayor Barat seperti sebelumnya.
   - Suara dibentuk: palu bernada dengan tapis rendah dan peluruhan panjang,
     bas berdenyut, perkusi dari derau — bukan osilator mentah.
   - Satu gaung pendek dan gain induk, dengan redam-naik perlahan supaya radio
     tidak pernah menyalak begitu dinyalakan.
   ========================================================================== */

/** Nada dasar tiap stasiun (Hz) dan tempo dalam ketukan per menit. */
interface Stasiun {
  dasar: number;
  bpm: number;
  /** Jarak nada dalam sen dari nada dasar, satu oktaf. */
  sen: number[];
  /** Pola melodi: indeks nada atau null (jeda), 16 langkah. */
  melodiA: (number | null)[];
  melodiB: (number | null)[];
  /** Pola bas, 16 langkah. */
  bas: (number | null)[];
  /** Pola perkusi: 'k' kendang rendah, 's' tamparan, 'h' ketukan tinggi. */
  perkusi: (string | null)[];
  /** Karakter suara melodi. */
  warna: 'palu' | 'petik' | 'pad';
  gain: number;
}

const _ = null;

const STASIUN: Record<Exclude<RadioStation, 'proklamasi'>, Stasiun> = {
  /* Gamelan: laras slendro, lima langkah hampir sama rata (~240 sen).
     Tenang, banyak ruang kosong, seperti gending yang mengalun. */
  slendro: {
    dasar: 196.0,
    bpm: 68,
    sen: [0, 240, 480, 720, 960],
    melodiA: [0, _, _, 2, _, 1, _, _, 3, _, 2, _, _, 1, _, _],
    melodiB: [4, _, 3, _, _, 2, _, _, 1, _, _, 0, _, _, 2, _],
    bas: [0, _, _, _, _, _, _, _, 3, _, _, _, _, _, _, _],
    perkusi: [_, _, _, _, 'h', _, _, _, _, _, _, _, 'h', _, _, _],
    warna: 'palu',
    gain: 0.34
  },

  /* Dangdut: ketukan kendang khas (tak-dung), bas berjalan, melodi minor. */
  dangdut: {
    dasar: 220.0,
    bpm: 96,
    sen: [0, 200, 300, 500, 700, 800, 1000],
    melodiA: [_, _, 4, _, 3, _, _, 2, _, _, 3, _, 4, _, _, _],
    melodiB: [_, _, 2, _, 1, _, _, 0, _, _, 2, _, 3, _, 4, _],
    bas: [0, _, _, 0, _, _, 3, _, 4, _, _, 4, _, _, 3, _],
    perkusi: ['k', _, 'h', 's', _, 'h', 'k', _, 'k', _, 'h', 's', _, 'h', 'k', 'h'],
    warna: 'petik',
    gain: 0.3
  },

  /* City pop: akor lembut, bas sinkop, suasana kota sore. */
  citypop: {
    dasar: 174.61,
    bpm: 84,
    sen: [0, 200, 400, 700, 900, 1100],
    melodiA: [2, _, _, _, 4, _, _, _, 3, _, _, _, 1, _, _, _],
    melodiB: [4, _, _, _, 3, _, _, _, 5, _, _, _, 2, _, _, _],
    bas: [0, _, _, 2, _, _, 3, _, _, 2, _, _, 0, _, _, _],
    perkusi: [_, _, 'h', _, 's', _, 'h', _, _, _, 'h', _, 's', _, 'h', _],
    warna: 'pad',
    gain: 0.26
  }
};

const hz = (dasar: number, sen: number, oktaf = 0) =>
  dasar * Math.pow(2, sen / 1200 + oktaf);

export class MesinMusik {
  private ctx: AudioContext;
  private induk: GainNode;
  private gaung: ConvolverNode | null = null;
  private kirimGaung: GainNode;
  private derau: AudioBuffer | null = null;

  private stasiun: RadioStation = 'slendro';
  private jalan = false;
  private timer: number | null = null;

  private langkah = 0;
  private waktuBerikut = 0;

  private static readonly LOOKAHEAD = 0.14;
  private static readonly TICK_MS = 25;

  constructor(ctx: AudioContext) {
    this.ctx = ctx;

    this.induk = ctx.createGain();
    this.induk.gain.value = 0;
    this.induk.connect(ctx.destination);

    this.kirimGaung = ctx.createGain();
    this.kirimGaung.gain.value = 0.22;
    this.kirimGaung.connect(this.induk);

    try {
      const conv = ctx.createConvolver();
      conv.buffer = this.buatImpuls(1.6, 2.6);
      conv.connect(this.kirimGaung);
      this.gaung = conv;
    } catch (_) {
      this.gaung = null;
    }

    this.derau = this.buatDerau();
  }

  /** Gaung sintetis: derau yang meluruh. Murah, dan membuat setiap not
   *  terdengar berada di suatu ruang alih-alih menempel di telinga. */
  private buatImpuls(detik: number, peluruhan: number): AudioBuffer {
    const laju = this.ctx.sampleRate;
    const n = Math.floor(laju * detik);
    const buf = this.ctx.createBuffer(2, n, laju);
    for (let c = 0; c < 2; c++) {
      const data = buf.getChannelData(c);
      for (let i = 0; i < n; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, peluruhan);
      }
    }
    return buf;
  }

  private buatDerau(): AudioBuffer {
    const laju = this.ctx.sampleRate;
    const n = Math.floor(laju * 0.4);
    const buf = this.ctx.createBuffer(1, n, laju);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  public setStasiun(s: RadioStation) {
    if (s === this.stasiun) return;
    this.stasiun = s;
    this.langkah = 0;
    // Jeda singkat saat berpindah stasiun, seperti pemindaian gelombang.
    const t = this.ctx.currentTime;
    this.induk.gain.cancelScheduledValues(t);
    this.induk.gain.setValueAtTime(this.induk.gain.value, t);
    this.induk.gain.linearRampToValueAtTime(0, t + 0.08);
    if (this.jalan && s !== 'proklamasi') {
      this.induk.gain.linearRampToValueAtTime(1, t + 0.5);
    }
  }

  public mulai() {
    if (this.jalan) return;
    this.jalan = true;
    this.langkah = 0;
    this.waktuBerikut = this.ctx.currentTime + 0.08;

    const t = this.ctx.currentTime;
    this.induk.gain.cancelScheduledValues(t);
    this.induk.gain.setValueAtTime(0, t);
    this.induk.gain.linearRampToValueAtTime(1, t + 1.2);

    this.timer = window.setInterval(() => this.jadwalkan(), MesinMusik.TICK_MS);
  }

  public berhenti() {
    if (!this.jalan) return;
    this.jalan = false;
    const t = this.ctx.currentTime;
    this.induk.gain.cancelScheduledValues(t);
    this.induk.gain.setValueAtTime(this.induk.gain.value, t);
    this.induk.gain.linearRampToValueAtTime(0, t + 0.35);
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  public lepas() {
    this.berhenti();
    try {
      this.induk.disconnect();
      this.kirimGaung.disconnect();
      this.gaung?.disconnect();
    } catch (_) {}
  }

  /** Penjadwal lookahead. Menaruh not ke masa depan dekat memakai jam
   *  AudioContext, sehingga ketukan tidak pernah meleset karena frame berat. */
  private jadwalkan() {
    if (!this.jalan) return;
    if (this.stasiun === 'proklamasi') return;

    const st = STASIUN[this.stasiun as Exclude<RadioStation, 'proklamasi'>];
    if (!st) return;

    const perLangkah = 60 / st.bpm / 4; // 16 langkah per birama 4/4
    const batas = this.ctx.currentTime + MesinMusik.LOOKAHEAD;

    while (this.waktuBerikut < batas) {
      this.mainkanLangkah(st, this.langkah, this.waktuBerikut);
      this.langkah = (this.langkah + 1) % 64; // frasa empat birama
      this.waktuBerikut += perLangkah;
    }
  }

  private mainkanLangkah(st: Stasiun, langkah: number, t: number) {
    const dalamBirama = langkah % 16;
    const birama = Math.floor(langkah / 16);
    // Birama ketiga memakai pola B supaya ada bentuk frasa, bukan satu putaran
    // yang sama terus-menerus.
    const melodi = birama === 2 || birama === 3 ? st.melodiB : st.melodiA;

    const nMel = melodi[dalamBirama];
    if (nMel !== null && nMel !== undefined) {
      const oktaf = birama === 3 && dalamBirama > 8 ? 1 : 0;
      const f = hz(st.dasar, st.sen[nMel % st.sen.length], oktaf + 1);
      if (st.warna === 'pad') this.pad(f, t, st.gain * 0.5);
      else this.palu(f, t, st.gain, st.warna === 'petik' ? 0.5 : 1.25);
    }

    const nBas = st.bas[dalamBirama];
    if (nBas !== null && nBas !== undefined) {
      this.bas(hz(st.dasar, st.sen[nBas % st.sen.length], -1), t, st.gain * 0.85);
    }

    const p = st.perkusi[dalamBirama];
    if (p) this.perkusi(p, t, st.gain);
  }

  private sambung(node: AudioNode) {
    node.connect(this.induk);
    if (this.gaung) node.connect(this.gaung);
  }

  /** Palu bernada: dua osilator melalui tapis rendah, peluruhan panjang.
   *  Mendekati bonang/saron dibanding gelombang segitiga telanjang. */
  private palu(freq: number, t: number, gain: number, panjang: number) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(Math.min(5200, freq * 7), t);
    f.Q.value = 0.9;

    const o1 = ctx.createOscillator();
    o1.type = 'triangle';
    o1.frequency.setValueAtTime(freq, t);

    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    // Sedikit sumbang: logam yang dipukul tidak pernah harmonik sempurna.
    o2.frequency.setValueAtTime(freq * 2.01, t);

    const g2 = ctx.createGain();
    g2.gain.value = 0.3;
    o2.connect(g2);
    g2.connect(f);
    o1.connect(f);
    f.connect(g);
    this.sambung(g);

    const puncak = gain * 0.5;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(puncak, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + panjang);

    o1.start(t);
    o2.start(t);
    o1.stop(t + panjang + 0.05);
    o2.stop(t + panjang + 0.05);
  }

  private bas(freq: number, t: number, gain: number) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(320, t);
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq, t);
    o.connect(f);
    f.connect(g);
    g.connect(this.induk);

    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain * 0.5, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    o.start(t);
    o.stop(t + 0.6);
  }

  private pad(freq: number, t: number, gain: number) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(1800, t);

    [1, 1.005, 1.5].forEach((rasio, i) => {
      const o = ctx.createOscillator();
      o.type = i === 2 ? 'sine' : 'sawtooth';
      o.frequency.setValueAtTime(freq * rasio, t);
      const og = ctx.createGain();
      og.gain.value = i === 2 ? 0.25 : 0.4;
      o.connect(og);
      og.connect(f);
      o.start(t);
      o.stop(t + 1.5);
    });

    f.connect(g);
    this.sambung(g);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain * 0.4, t + 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.45);
  }

  private perkusi(jenis: string, t: number, gain: number) {
    const ctx = this.ctx;
    if (!this.derau) return;

    const src = ctx.createBufferSource();
    src.buffer = this.derau;
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();

    let panjang = 0.08;
    if (jenis === 'k') {
      // Kendang rendah: derau yang ditapis rapat plus nada turun.
      f.type = 'lowpass';
      f.frequency.setValueAtTime(220, t);
      panjang = 0.18;
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(130, t);
      o.frequency.exponentialRampToValueAtTime(58, t + 0.14);
      og.gain.setValueAtTime(gain * 0.55, t);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(og);
      og.connect(this.induk);
      o.start(t);
      o.stop(t + 0.2);
    } else if (jenis === 's') {
      f.type = 'bandpass';
      f.frequency.setValueAtTime(1900, t);
      f.Q.value = 1.2;
      panjang = 0.12;
    } else {
      f.type = 'highpass';
      f.frequency.setValueAtTime(6500, t);
      panjang = 0.05;
    }

    src.connect(f);
    f.connect(g);
    this.sambung(g);
    g.gain.setValueAtTime(gain * (jenis === 'h' ? 0.16 : 0.3), t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + panjang);
    src.start(t);
    src.stop(t + panjang + 0.02);
  }
}
