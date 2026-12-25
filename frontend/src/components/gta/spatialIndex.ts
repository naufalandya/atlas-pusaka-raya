import { WorldCollider } from './types';

/* ==========================================================================
   INDEKS RUANG — grid seragam untuk penapisan tumbukan.

   Sebelum ini, setiap pemeriksaan tumbukan memindai SELURUH daftar collider
   secara linear. Pemeriksaan itu terjadi beberapa kali per frame: sekali
   untuk ketinggian tanah, lalu sampai tiga kali lagi untuk penyelesaian
   tumbukan mendatar, untuk pemain dan kendaraan. Dengan ribuan collider,
   itu puluhan ribu pemeriksaan per frame hanya untuk berjalan lurus — dan
   itulah penyebab tersendat yang tidak terlihat di penghitung draw call.

   Grid ini memangkasnya menjadi hanya collider di sel-sel sekitar. Collider
   yang sangat besar (gedung, pelataran) disimpan di daftar terpisah supaya
   tidak menggandakan diri ke ratusan sel.
   ========================================================================== */

const SEL = 16;
/** Collider yang mencakup lebih dari ini kali ini sel dianggap "besar". */
const BATAS_SEL_BESAR = 36;

const kunci = (ix: number, iz: number) => ix * 100003 + iz;

export class IndeksRuang {
  private peta = new Map<number, number[]>();
  private besar: number[] = [];
  private colliders: WorldCollider[] = [];
  /** Penanda kunjungan supaya hasil kueri tidak berisi duplikat. */
  private cap: Int32Array = new Int32Array(0);
  private capKini = 0;
  private hasil: WorldCollider[] = [];

  constructor(colliders: WorldCollider[] = []) {
    this.bangun(colliders);
  }

  public get jumlah(): number {
    return this.colliders.length;
  }

  public get statistik() {
    let isiSel = 0;
    this.peta.forEach((d) => (isiSel += d.length));
    return {
      collider: this.colliders.length,
      besar: this.besar.length,
      sel: this.peta.size,
      rataPerSel: this.peta.size ? +(isiSel / this.peta.size).toFixed(1) : 0
    };
  }

  public bangun(colliders: WorldCollider[]) {
    this.colliders = colliders;
    this.peta.clear();
    this.besar.length = 0;
    this.cap = new Int32Array(colliders.length);
    this.capKini = 0;

    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];

      // Pre-compute camera passability to avoid repeated string searches in the animation loop
      if (
        c.isWalkableTop ||
        (c.name && (
          c.name.includes('Tangga') ||
          c.name.includes('Teras') ||
          c.name.includes('Pelataran') ||
          c.name.includes('Panggung') ||
          c.name.includes('Dais') ||
          c.name.includes('Plinth') ||
          c.name.includes('Podium') ||
          c.name.includes('Undakan') ||
          c.name.includes('Lantai') ||
          c.name.includes('Jalan')
        ))
      ) {
        c.isCameraPassable = true;
      }

      let minX: number;
      let maxX: number;
      let minZ: number;
      let maxZ: number;

      if (c.type === 'circle') {
        const r = c.radius ?? 0;
        minX = (c.x ?? 0) - r;
        maxX = (c.x ?? 0) + r;
        minZ = (c.z ?? 0) - r;
        maxZ = (c.z ?? 0) + r;
      } else {
        minX = c.minX ?? 0;
        maxX = c.maxX ?? 0;
        minZ = c.minZ ?? 0;
        maxZ = c.maxZ ?? 0;
      }

      const ix0 = Math.floor(minX / SEL);
      const ix1 = Math.floor(maxX / SEL);
      const iz0 = Math.floor(minZ / SEL);
      const iz1 = Math.floor(maxZ / SEL);
      const luas = (ix1 - ix0 + 1) * (iz1 - iz0 + 1);

      if (luas > BATAS_SEL_BESAR) {
        this.besar.push(i);
        continue;
      }

      for (let ix = ix0; ix <= ix1; ix++) {
        for (let iz = iz0; iz <= iz1; iz++) {
          const k = kunci(ix, iz);
          const daftar = this.peta.get(k);
          if (daftar) daftar.push(i);
          else this.peta.set(k, [i]);
        }
      }
    }
  }

  /** Collider yang mungkin bersinggungan dengan kotak mendatar yang diberikan.
   *  Larik yang dikembalikan dipakai ulang antar panggilan — salin bila perlu
   *  disimpan. */
  public kueriKotak(minX: number, maxX: number, minZ: number, maxZ: number): WorldCollider[] {
    const hasil = this.hasil;
    hasil.length = 0;
    this.capKini++;
    const cap = this.cap;
    const kini = this.capKini;

    for (let n = 0; n < this.besar.length; n++) {
      const i = this.besar[n];
      cap[i] = kini;
      hasil.push(this.colliders[i]);
    }

    const ix0 = Math.floor(minX / SEL);
    const ix1 = Math.floor(maxX / SEL);
    const iz0 = Math.floor(minZ / SEL);
    const iz1 = Math.floor(maxZ / SEL);

    for (let ix = ix0; ix <= ix1; ix++) {
      for (let iz = iz0; iz <= iz1; iz++) {
        const daftar = this.peta.get(kunci(ix, iz));
        if (!daftar) continue;
        for (let n = 0; n < daftar.length; n++) {
          const i = daftar[n];
          if (cap[i] === kini) continue;
          cap[i] = kini;
          hasil.push(this.colliders[i]);
        }
      }
    }

    return hasil;
  }

  /** Collider di sekitar satu titik, dengan jangkauan radius. */
  public kueriTitik(x: number, z: number, radius: number = 0): WorldCollider[] {
    return this.kueriKotak(x - radius, x + radius, z - radius, z + radius);
  }
}

/** Indeks tunggal untuk dunia yang sedang dimuat. Dibangun ulang setiap kali
 *  dunia dibangun; kalau belum ada, pemanggil jatuh kembali ke pemindaian
 *  linear supaya tidak pernah gagal. */
let indeksAktif: IndeksRuang | null = null;

export const pasangIndeks = (colliders: WorldCollider[]): IndeksRuang => {
  indeksAktif = new IndeksRuang(colliders);
  return indeksAktif;
};

export const ambilIndeks = (): IndeksRuang | null => indeksAktif;

export const lepasIndeks = () => {
  indeksAktif = null;
};
