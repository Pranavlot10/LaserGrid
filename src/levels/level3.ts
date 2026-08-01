import { Direction } from '../engine/Direction';
import { Level } from '../types/level';

/**
 * Level 3 Definition
 * 6x6 grid with laser source at (0,3) facing DOWN, mirror at (3,3), and target at (3,0).
 */
export const level3: Level = {
  id: 'level-3',
  name: 'Level 3',
  gridSize: 6,
  objects: [
    {
      id: 'source-3',
      type: 'source',
      row: 0,
      col: 3,
      direction: Direction.DOWN,
    },
    {
      id: 'mirror-3',
      type: 'mirror',
      row: 3,
      col: 3,
      rotation: 90,
    },
    {
      id: 'target-3',
      type: 'target',
      row: 3,
      col: 0,
    },
  ],
};
