import { Direction } from '../engine/Direction';

export type GameObjectType = 'source' | 'mirror' | 'target' | 'wall';

export interface BaseGameObject {
  id: string;
  type: GameObjectType;
  row: number;
  col: number;
}

export interface LaserSourceObject extends BaseGameObject {
  type: 'source';
  direction: Direction;
}

export interface MirrorObject extends BaseGameObject {
  type: 'mirror';
  rotation: number;
}

export interface TargetObject extends BaseGameObject {
  type: 'target';
}

export interface WallObject extends BaseGameObject {
  type: 'wall';
}

export type GameObject =
  | LaserSourceObject
  | MirrorObject
  | TargetObject
  | WallObject;

export interface Level {
  id: string;
  name: string;
  gridSize: number;
  objects: GameObject[];
}
