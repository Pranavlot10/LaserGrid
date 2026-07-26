import { Direction } from '../engine/Direction';

export type GameObjectType = 'source' | 'mirror';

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

export type GameObject = LaserSourceObject | MirrorObject;

export interface Level {
  id: string;
  name: string;
  gridSize: number;
  objects: GameObject[];
}
