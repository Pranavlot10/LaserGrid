/**
 * Enum representing the cardinal directions of laser movement in degrees.
 */
export enum Direction {
  RIGHT = 0,
  DOWN = 90,
  LEFT = 180,
  UP = 270,
}

/**
 * Returns row and column offsets (dRow, dCol) for a given direction.
 */
export function getDirectionVector(direction: Direction): { dRow: number; dCol: number } {
  const normalized = ((direction % 360) + 360) % 360;
  switch (normalized) {
    case Direction.RIGHT:
      return { dRow: 0, dCol: 1 };
    case Direction.DOWN:
      return { dRow: 1, dCol: 0 };
    case Direction.LEFT:
      return { dRow: 0, dCol: -1 };
    case Direction.UP:
      return { dRow: -1, dCol: 0 };
    default:
      return { dRow: 0, dCol: 1 };
  }
}
