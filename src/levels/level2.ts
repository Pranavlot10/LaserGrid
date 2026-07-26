import { Direction } from '../engine/Direction';
import { Level } from '../types/level';

/**
 * Level 2 Definition
 * 5x5 grid with laser source at (4,1) facing UP, mirror at (1,1), and target at (1,4).
 */
export const level2: Level = {
  id: 'level-2',
  name: 'Level 2',
  gridSize: 5,
  objects: [
    {
      id: 'source-2',
      type: 'source',
      row: 4,
      col: 1,
      direction: Direction.UP,
    },
    {
      id: 'mirror-2',
      type: 'mirror',
      row: 1,
      col: 1,
      rotation: 90,
    },
    {
      id: 'target-2',
      type: 'target',
      row: 1,
      col: 4,
    },
  ],
};
