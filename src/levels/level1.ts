import { Direction } from '../engine/Direction';
import { Level } from '../types/level';

/**
 * Level 1 Definition
 * Configured with a 5x5 grid, a laser source at (2,0), a mirror at (2,2), and a target at (0,2).
 */
export const level1: Level = {
  id: 'level-1',
  name: 'Level 1',
  gridSize: 5,
  objects: [
    {
      id: 'source-1',
      type: 'source',
      row: 2,
      col: 0,
      direction: Direction.RIGHT,
    },
    {
      id: 'mirror-1',
      type: 'mirror',
      row: 2,
      col: 2,
      rotation: 90,
    },
    {
      id: 'target-1',
      type: 'target',
      row: 0,
      col: 2,
    },
  ],
};
