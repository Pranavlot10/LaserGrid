import { Direction } from '../engine/Direction';
import { Level } from '../types/level';

/**
 * Level 4 Definition - Wall Introduction
 * 5x5 grid teaching wall blocker mechanic.
 * Direct UP path from (4,2) to (0,2) is blocked by Wall at (2,2).
 * Mirrors at (3,2), (3,4), and (0,4) route around the wall via column 4.
 */
export const level4: Level = {
  id: 'level-4',
  name: 'Level 4',
  gridSize: 5,
  objects: [
    {
      id: 'source-4',
      type: 'source',
      row: 4,
      col: 2,
      direction: Direction.UP,
    },
    {
      id: 'wall-4',
      type: 'wall',
      row: 2,
      col: 2,
    },
    {
      id: 'target-4',
      type: 'target',
      row: 0,
      col: 2,
    },
    {
      id: 'mirror-4a',
      type: 'mirror',
      row: 3,
      col: 2,
      rotation: 90, // \ diagonal
    },
    {
      id: 'mirror-4b',
      type: 'mirror',
      row: 3,
      col: 4,
      rotation: 90, // \ diagonal
    },
    {
      id: 'mirror-4c',
      type: 'mirror',
      row: 0,
      col: 4,
      rotation: 0, // / diagonal
    },
  ],
};
