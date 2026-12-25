import * as THREE from 'three';
import { PassportStamp } from '../../types/heritage';

export interface GtaJakarta3DGameProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlockStamp?: (stamp: PassportStamp) => void;
}

export interface WorldCollider {
  type: 'box' | 'circle';
  minX?: number;
  maxX?: number;
  minZ?: number;
  maxZ?: number;
  minY?: number;
  maxY?: number;
  x?: number;
  z?: number;
  radius?: number;
  name?: string;
  isWalkableTop?: boolean;
  isCameraPassable?: boolean;
}

export interface CollectibleCoin {
  id: string;
  mesh: THREE.Group;
  x: number;
  y: number;
  z: number;
  baseY: number;
  collected: boolean;
  value: number;
}

export interface CollectibleGem {
  id: string;
  mesh: THREE.Mesh;
  x: number;
  y: number;
  z: number;
  baseY: number;
  collected: boolean;
  title: string;
  value: number;
}

export interface JumpPad {
  x: number;
  z: number;
  mesh: THREE.Group;
  launchForce: number;
}

export interface SpeedBoostPad {
  x: number;
  z: number;
  mesh: THREE.Group;
}

export interface StreetProp {
  id: string;
  mesh: THREE.Mesh | THREE.Group;
  x: number;
  y: number;
  z: number;
  radius: number;
  vx: number;
  vy: number;
  vz: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  vRotX: number;
  vRotY: number;
  isHit: boolean;
  mass?: number;
}

export interface NpcEntity {
  id: string;
  name: string;
  role: string;
  x: number;
  z: number;
  mesh: THREE.Group;
  avatar: string;
  dialogue: string[];
  mixer?: THREE.AnimationMixer;
  playWave?: () => void;
}

export interface ParticleItem {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  size: number;
}

export interface ParkedCarDef {
  model: 'car_taxi' | 'car_police' | 'car_sedan' | 'car_hatchback';
  x: number;
  z: number;
  rot: number;
  name: string;
}

export interface DioramaPhotoItem {
  id?: string;
  url: string;
  title?: string;
  caption?: string;
  sort_order?: number;
}

export interface DioramaItem {
  id: string;
  title: string;
  era: string;
  desc: string;
  artifact: string;
  imageUrl?: string;
  sourceUrl?: string;
  x?: number;
  z?: number;
  photos?: DioramaPhotoItem[];
  activePhotoIndex?: number;
}

export interface PlayerState {
  x: number;
  y: number;
  z: number;
  rotY: number;
  vy: number;
  isGrounded: boolean;
  inVehicle: boolean;
}

export interface VehicleState {
  x: number;
  y: number;
  z: number;
  rotY: number;
  speed: number;
  maxSpeed: number;
  accel: number;
  brakeDecel: number;
  friction: number;
  steerSpeed: number;
  boostTimer: number;
  rollAngle: number;
  pitchAngle: number;
  impactShake: number;
}

export interface MouseState {
  yaw: number;
  pitch: number;
  isDragging: boolean;
  startX: number;
  startY: number;
}

export type ZoneType = 'park' | 'museum' | 'peak' | 'sanctum';
export type QuestStage = 'meet_udin' | 'time_trial' | 'find_relics' | 'bundaran_hi' | 'free_roam';
export type JourneyStage = QuestStage;
export type RadioStation = 'slendro' | 'dangdut' | 'citypop' | 'proklamasi';
export type BajajSkin = 'classic_orange' | 'batik_gold' | 'neon_cyber' | 'merah_putih';
export type PlayerSkin = 'batik_peci' | 'jawara_silat' | 'ondel_ondel';

export interface SanctumRelicData {
  id: string;
  name: string;
  category: string;
  origin: string;
  era: string;
  desc: string;
  philosophicalMeaning: string;
  statusOPK: string;
  icon: string;
}

export interface SanctumArtifactItem {
  id: string;
  name: string;
  mesh: THREE.Group;
  aura?: THREE.Mesh;
  baseY: number;
  x: number;
  z: number;
}

export interface CloudItem {
  group: THREE.Group;
  speed: number;
  baseY: number;
  phase: number;
}
