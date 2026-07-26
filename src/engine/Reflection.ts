import { Direction } from './Direction';

/**
 * Calculates the reflected direction when a laser hits a mirror at a given rotation angle.
 *
 * Mirror Orientations:
 * - 0° / 180°: Diagonal line '/' (bottom-left to top-right)
 * - 90° / 270°: Diagonal line '\' (top-left to bottom-right)
 *
 * @param incomingDirection - Direction the laser beam is traveling when it strikes the mirror
 * @param mirrorRotation - Mirror orientation in degrees (0, 90, 180, 270)
 * @returns Reflected Direction
 */
export function reflectLaser(incomingDirection: Direction, mirrorRotation: number): Direction {
  const normRotation = ((mirrorRotation % 360) + 360) % 360;
  const normDirection = ((incomingDirection % 360) + 360) % 360;

  // Rotation 0° or 180° corresponds to '/' diagonal
  if (normRotation === 0 || normRotation === 180) {
    switch (normDirection) {
      case Direction.RIGHT:
        return Direction.UP;
      case Direction.DOWN:
        return Direction.LEFT;
      case Direction.LEFT:
        return Direction.DOWN;
      case Direction.UP:
        return Direction.RIGHT;
    }
  } else {
    // Rotation 90° or 270° corresponds to '\' diagonal
    switch (normDirection) {
      case Direction.RIGHT:
        return Direction.DOWN;
      case Direction.DOWN:
        return Direction.RIGHT;
      case Direction.LEFT:
        return Direction.UP;
      case Direction.UP:
        return Direction.LEFT;
    }
  }

  return normDirection;
}
