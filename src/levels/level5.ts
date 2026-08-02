import { Direction } from '../engine/Direction';
import { Level } from '../types/level';

/**
 * Level 5 Definition - Wall + Multi-Mirror Routing Puzzle
 * 5x5 grid with 1 Wall, 1 Source, 1 Target, and 3 Mirrors.
 *
 * Source: (4, 1), UP
 * Target: (2, 3)
 * Wall: (2, 1)
 * Mirror 1 (mirror-5a): (2, 2), initial 90° (\ diagonal)
 * Mirror 2 (mirror-5b): (3, 1), initial 90° (\ diagonal)
 * Mirror 3 (mirror-5c): (3, 2), initial 90° (\ diagonal)
 */
export const level5: Level = {
  id: 'level-5',
  name: 'Level 5',
  gridSize: 5,
  objects: [
    {
      id: 'source-5',
      type: 'source',
      row: 4,
      col: 1,
      direction: Direction.UP,
    },
    {
      id: 'target-5',
      type: 'target',
      row: 2,
      col: 3,
    },
    {
      id: 'wall-5',
      type: 'wall',
      row: 2,
      col: 1,
    },
    {
      id: 'mirror-5a',
      type: 'mirror',
      row: 2,
      col: 2,
      rotation: 90, // \ diagonal
    },
    {
      id: 'mirror-5b',
      type: 'mirror',
      row: 3,
      col: 1,
      rotation: 90, // \ diagonal
    },
    {
      id: 'mirror-5c',
      type: 'mirror',
      row: 3,
      col: 2,
      rotation: 90, // \ diagonal
    },
  ],
};
