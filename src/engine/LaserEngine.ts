import { Level, LaserSourceObject, MirrorObject } from '../types/level';
import { Direction, getDirectionVector } from './Direction';
import { reflectLaser } from './Reflection';

export interface LaserSourceConfig {
  row: number;
  col: number;
  direction: Direction;
}

export interface MirrorConfig {
  row: number;
  col: number;
  rotation: number;
}

export interface BeamSegment {
  startRow: number;
  startCol: number;
  endRow: number;
  endCol: number;
  direction: Direction;
  isSourceSegment: boolean;
  hitsBoardEdge: boolean;
}

export interface CalculateLaserPathParams {
  level?: Level;
  mirrorRotations?: Record<string, number>;
  source?: LaserSourceConfig;
  mirror?: MirrorConfig;
  gridSize?: number;
}

/**
 * Calculates all linear segments of the laser beam path from source to grid boundary,
 * taking into account reflections off mirrors along the path.
 */
export function calculateLaserPath(params: CalculateLaserPathParams): BeamSegment[] {
  let source: LaserSourceConfig | undefined = params.source;
  let mirror: MirrorConfig | undefined = params.mirror;
  let gridSize = params.gridSize ?? 5;

  // Extract source and mirror configuration from Level object if provided
  if (params.level) {
    gridSize = params.level.gridSize;

    const sourceObj = params.level.objects.find(
      (obj): obj is LaserSourceObject => obj.type === 'source'
    );
    if (sourceObj) {
      source = {
        row: sourceObj.row,
        col: sourceObj.col,
        direction: sourceObj.direction,
      };
    }

    const mirrorObj = params.level.objects.find(
      (obj): obj is MirrorObject => obj.type === 'mirror'
    );
    if (mirrorObj) {
      const rotation = params.mirrorRotations?.[mirrorObj.id] ?? mirrorObj.rotation;
      mirror = {
        row: mirrorObj.row,
        col: mirrorObj.col,
        rotation,
      };
    }
  }

  if (!source) {
    return [];
  }

  const segments: BeamSegment[] = [];
  let currentPoint = { row: source.row, col: source.col };
  let currentDir = source.direction;
  let isFirstSegment = true;

  const maxSteps = 100;
  let steps = 0;

  while (steps < maxSteps) {
    steps++;
    const { dRow, dCol } = getDirectionVector(currentDir);
    const segmentStart = { ...currentPoint };
    let hitObject = false;

    let currR = currentPoint.row;
    let currC = currentPoint.col;

    while (true) {
      const nextR = currR + dRow;
      const nextC = currC + dCol;

      // Check if next step exits grid boundaries
      if (nextR < 0 || nextR >= gridSize || nextC < 0 || nextC >= gridSize) {
        segments.push({
          startRow: segmentStart.row,
          startCol: segmentStart.col,
          endRow: currR,
          endCol: currC,
          direction: currentDir,
          isSourceSegment: isFirstSegment,
          hitsBoardEdge: true,
        });
        return segments;
      }

      currR = nextR;
      currC = nextC;

      // Check if ray hits mirror
      if (mirror && currR === mirror.row && currC === mirror.col) {
        segments.push({
          startRow: segmentStart.row,
          startCol: segmentStart.col,
          endRow: currR,
          endCol: currC,
          direction: currentDir,
          isSourceSegment: isFirstSegment,
          hitsBoardEdge: false,
        });

        // Compute new direction after reflection
        currentDir = reflectLaser(currentDir, mirror.rotation);
        currentPoint = { row: currR, col: currC };
        isFirstSegment = false;
        hitObject = true;
        break;
      }
    }

    if (!hitObject) {
      break;
    }
  }

  return segments;
}
