import { WorldCollider, ZoneType } from './types';
import { ambilIndeks } from './spatialIndex';

export class GtaPhysics {
  /**
   * Calculates the exact ground / standing surface elevation directly underneath (x, z)
   */
  public static getGroundY(
    x: number,
    z: number,
    currentY: number,
    zone: ZoneType,
    colliders: WorldCollider[]
  ): number {
    let ground = 0.0;

    if (zone === 'peak') {
      return 265.0;
    } else if (zone === 'museum') {
      ground = -49.45;
    } else if (zone === 'sanctum') {
      ground = -180.0;
      // Central Dais Plinth at x=0, z=-4.0 (radius 5.2, height 0.82)
      const distToDais = Math.hypot(x, z - (-4.0));
      if (distToDais <= 5.2) {
        ground = -179.18;
      } else if (distToDais <= 5.8) {
        const t = (5.8 - distToDais) / 0.6;
        ground = -180.0 + t * 0.82;
      }
    } else {
      // Park Zone: Check 4 Grand Stepped Staircases of Monas (Ramps connecting lawn y=0 to Base 1 terrace y=7.0)
      const isInSouthStair = Math.abs(x) <= 24.5 && z >= 68.0 && z <= 149.0;
      const isInNorthStair = Math.abs(x) <= 24.5 && z >= -149.0 && z <= -68.0;
      const isInEastStair = Math.abs(z) <= 24.5 && x >= 68.0 && x <= 149.0;
      const isInWestStair = Math.abs(z) <= 24.5 && x >= -149.0 && x <= -68.0;
      const isOnAnyStair = isInSouthStair || isInNorthStair || isInEastStair || isInWestStair;

      // 1. South Grand Stairs (connecting Monas south promenade to museum entrance)
      if (isInSouthStair) {
        if (z <= 110.0) {
          ground = Math.max(ground, 7.0);
        } else {
          const t = Math.max(0, Math.min(1, (146.5 - z) / 36.5));
          ground = Math.max(ground, t * 7.0);
        }
      }
      // 2. North Grand Stairs
      else if (isInNorthStair) {
        if (z >= -110.0) {
          ground = Math.max(ground, 7.0);
        } else {
          const t = Math.max(0, Math.min(1, (z - (-146.5)) / 36.5));
          ground = Math.max(ground, t * 7.0);
        }
      }
      // 3. East Grand Stairs
      else if (isInEastStair) {
        if (x <= 110.0) {
          ground = Math.max(ground, 7.0);
        } else {
          const t = Math.max(0, Math.min(1, (146.5 - x) / 36.5));
          ground = Math.max(ground, t * 7.0);
        }
      }
      // 4. West Grand Stairs
      else if (isInWestStair) {
        if (x >= -110.0) {
          ground = Math.max(ground, 7.0);
        } else {
          const t = Math.max(0, Math.min(1, (x - (-146.5)) / 36.5));
          ground = Math.max(ground, t * 7.0);
        }
      }

      // 5. Paviliun Dimensi Pusaka Narnia (Northeast lawn x = 185, z = -85): Front access steps & porch
      const isInPavilionStairs = Math.abs(x - 185.0) <= 5.0 && z >= -85.0 + 2.5 && z <= -85.0 + 11.2;
      if (isInPavilionStairs) {
        if (z <= -85.0 + 7.6) {
          ground = Math.max(ground, 1.2);
        } else if (z <= -85.0 + 9.0) {
          ground = Math.max(ground, 0.8);
        } else {
          const t = Math.max(0, Math.min(1, (-85.0 + 10.8 - z) / 2.8));
          ground = Math.max(ground, t * 0.8);
        }
      }
      // Paviliun Terrace Plinth (20m x 16m at y = 1.2)
      if (Math.abs(x - 185.0) <= 10.2 && Math.abs(z - (-85.0)) <= 8.2) {
        ground = Math.max(ground, 1.2);
      }

      // MONAS BASE 1 COLOSSAL PLAZA (220m x 220m at y = 7.0)
      if (Math.abs(x) <= 110.0 && Math.abs(z) <= 110.0) {
        if (currentY >= 4.0 || isOnAnyStair) {
          ground = Math.max(ground, 7.0);
        }
      }
    }

    // Permukaan yang bisa dipijak (dais, panggung, undakan vitrin, bangku,
    // atap warung). Hanya collider di sekitar kaki pemain yang diperiksa;
    // pemindaian linear seluruh dunia dulu terjadi setiap frame.
    const indeks = ambilIndeks();
    const dekat = indeks ? indeks.kueriTitik(x, z, 1.0) : colliders;

    for (let i = 0; i < dekat.length; i++) {
      const c = dekat[i];
      if (!c.isWalkableTop || c.maxY === undefined) continue;

      // Zone-based filtering
      if (zone === 'sanctum' && (c.minY ?? 0) > -100) continue;
      if (zone === 'museum' && ((c.maxY ?? 0) < -100 || (c.minY ?? 0) > -30)) continue;
      if (zone === 'park' && (c.maxY ?? 0) < -20) continue;

      const topY = c.maxY;
      // Object surface must be within stepping reach below or slightly above player feet (up to 1.2m step/ramp tolerance)
      if (topY > currentY + 1.2) continue;

      if (c.type === 'box' && c.minX !== undefined && c.maxX !== undefined && c.minZ !== undefined && c.maxZ !== undefined) {
        if (x >= c.minX - 0.25 && x <= c.maxX + 0.25 && z >= c.minZ - 0.25 && z <= c.maxZ + 0.25) {
          ground = Math.max(ground, topY);
        }
      } else if (c.type === 'circle' && c.x !== undefined && c.z !== undefined && c.radius !== undefined) {
        const dist = Math.hypot(x - c.x, z - c.z);
        if (dist <= c.radius + 0.25) {
          ground = Math.max(ground, topY);
        }
      }
    }

    return ground;
  }

  /**
   * Resolves horizontal collisions in full 3D space with height awareness & 3-pass relaxation solver
   */
  public static resolveCollisions3D(
    pos: { x: number; z: number },
    radius: number,
    currentY: number,
    colliders: WorldCollider[],
    zoneOrCb?: ZoneType | ((nx: number, nz: number, name?: string) => void),
    onCollide?: (nx: number, nz: number, name?: string) => void
  ): boolean {
    let hasCollided = false;
    const cb = typeof zoneOrCb === 'function' ? zoneOrCb : onCollide;
    const zone: ZoneType | undefined = typeof zoneOrCb === 'string' ? zoneOrCb : undefined;

    // Check if player is currently in one of the 4 Grand Staircase corridors leading onto Base 1 (extended to 95m for seamless entry onto terrace)
    const isInSouthStairCorridor = Math.abs(pos.x) <= 23.0 && pos.z >= 95.0 && pos.z <= 147.0;
    const isInNorthStairCorridor = Math.abs(pos.x) <= 23.0 && pos.z >= -147.0 && pos.z <= -95.0;
    const isInEastStairCorridor = Math.abs(pos.z) <= 23.0 && pos.x >= 95.0 && pos.x <= 147.0;
    const isInWestStairCorridor = Math.abs(pos.z) <= 23.0 && pos.x >= -147.0 && pos.x <= -95.0;
    const isOnAnyStaircase = isInSouthStairCorridor || isInNorthStairCorridor || isInEastStairCorridor || isInWestStairCorridor;

    // Penyelesai berulang (sampai 3 kali relaksasi supaya sudut terselesaikan
    // rapi). Daftar kandidat diambil dari indeks ruang di setiap iterasi
    // karena posisi bisa bergeser cukup jauh setelah dorongan pertama.
    const indeks = ambilIndeks();

    for (let iter = 0; iter < 3; iter++) {
      let iterCollided = false;
      const dekat = indeks ? indeks.kueriTitik(pos.x, pos.z, radius + 2.0) : colliders;

      for (let i = 0; i < dekat.length; i++) {
        const c = dekat[i];

        // Stairs, terraces, steps, daises, and floors are elevated walkable surfaces handled by getGroundY.
        // They must NEVER block horizontal walking or push the player back!
        if (
          (c.name?.includes('Tangga') && !c.name?.includes('Pembatas') && !c.name?.includes('Dinding')) ||

          c.name?.includes('Balkon Pelataran') ||
          c.name?.includes('Teras') ||
          c.name?.includes('Pelataran') ||
          c.name?.includes('Panggung') ||
          c.name?.includes('Dais') ||
          c.name?.includes('Plinth') ||
          c.name?.includes('Podium') ||
          c.name?.includes('Undakan')
        ) {
          continue;
        }

        const cMinY = c.minY ?? 0;
        const cMaxY = c.maxY ?? 500;

        // Fast zone-based vertical cull: skip sanctum colliders when outside, skip exterior colliders when in sanctum
        if (zone === 'sanctum' && cMinY > -100) continue;
        if (zone === 'museum' && (cMaxY < -100 || cMinY > -20)) continue;
        if (zone && zone !== 'sanctum' && zone !== 'museum' && cMaxY < -20) continue;

        // If player's feet are above the obstacle's top, they can walk/stand on top!
        if (currentY >= cMaxY - 0.25) continue;

        // If player's head is below the obstacle, they can walk underneath!
        if (currentY + 2.8 <= cMinY) continue;

        if (c.type === 'box' && c.minX !== undefined && c.maxX !== undefined && c.minZ !== undefined && c.maxZ !== undefined) {
          const bMinX = c.minX - radius;
          const bMaxX = c.maxX + radius;
          const bMinZ = c.minZ - radius;
          const bMaxZ = c.maxZ + radius;

          if (pos.x > bMinX && pos.x < bMaxX && pos.z > bMinZ && pos.z < bMaxZ) {
            hasCollided = true;
            iterCollided = true;
            const penLeft = pos.x - bMinX;
            const penRight = bMaxX - pos.x;
            const penTop = pos.z - bMinZ;
            const penBottom = bMaxZ - pos.z;

            const minPen = Math.min(penLeft, penRight, penTop, penBottom);

            if (minPen === penLeft) {
              pos.x = bMinX;
              cb?.(-1, 0, c.name);
            } else if (minPen === penRight) {
              pos.x = bMaxX;
              cb?.(1, 0, c.name);
            } else if (minPen === penTop) {
              pos.z = bMinZ;
              cb?.(0, -1, c.name);
            } else {
              pos.z = bMaxZ;
              cb?.(0, 1, c.name);
            }
          }
        } else if (c.type === 'circle' && c.x !== undefined && c.z !== undefined && c.radius !== undefined) {
          const dx = pos.x - c.x;
          const dz = pos.z - c.z;
          const dist = Math.hypot(dx, dz);
          const minDist = radius + c.radius;

          if (dist < minDist && dist > 0.0001) {
            hasCollided = true;
            iterCollided = true;
            const nx = dx / dist;
            const nz = dz / dist;
            pos.x = c.x + nx * minDist;
            pos.z = c.z + nz * minDist;
            cb?.(nx, nz, c.name);
          }
        }
      }

      if (!iterCollided) break;
    }

    return hasCollided;
  }
}
