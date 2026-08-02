import {
  LaserSourceObject,
  Level,
  MirrorObject,
  TargetObject,
  WallObject,
} from '../types/level';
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

export interface LaserEngineResult {
  segments: BeamSegment[];
  targetHitMap: Record<string, boolean>;
  levelCompleted: boolean;
}

/**
 * Calculates all linear segments of the laser beam path from source to grid boundary,
 * evaluates target hits, and determines overall level completion state.
 */
export function calculateLaserPath(params: CalculateLaserPathParams): LaserEngineResult {
  let source: LaserSourceConfig | undefined = params.source;
  let mirror: MirrorConfig | undefined = params.mirror;
  let gridSize = params.gridSize ?? 5;
  const targets: TargetObject[] = [];
  const walls: WallObject[] = [];

  // Extract objects configuration from Level object if provided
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

    params.level.objects.forEach((obj) => {
      if (obj.type === 'target') {
        targets.push(obj as TargetObject);
      } else if (obj.type === 'wall') {
        walls.push(obj as WallObject);
      }
    });
  }

  if (!source) {
    return { segments: [], targetHitMap: {}, levelCompleted: false };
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
        break;
      }

      currR = nextR;
      currC = nextC;

      // Check if ray hits a wall
      const hitWall = walls.find((w) => w.row === currR && w.col === currC);
      if (hitWall) {
        segments.push({
          startRow: segmentStart.row,
          startCol: segmentStart.col,
          endRow: currR,
          endCol: currC,
          direction: currentDir,
          isSourceSegment: isFirstSegment,
          hitsBoardEdge: false,
        });
        // Ray stops at wall, no further segment generated
        hitObject = false;
        break;
      }

      // Check if ray hits a mirror (from level objects or legacy single mirror config)
      let hitMirrorObject: MirrorObject | undefined;
      let mirrorRotation: number = 0;

      if (params.level) {
        const found = params.level.objects.find(
          (obj): obj is MirrorObject =>
            obj.type === 'mirror' && obj.row === currR && obj.col === currC
        );
        if (found) {
          hitMirrorObject = found;
          mirrorRotation =
            params.mirrorRotations?.[found.id] ?? found.rotation;
        }
      } else if (mirror && currR === mirror.row && currC === mirror.col) {
        mirrorRotation = mirror.rotation;
        hitMirrorObject = {
          id: 'legacy-mirror',
          type: 'mirror',
          row: mirror.row,
          col: mirror.col,
          rotation: mirror.rotation,
        };
      }

      if (hitMirrorObject) {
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
        currentDir = reflectLaser(currentDir, mirrorRotation);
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

  // Evaluate target activation for all targets in level
  const targetHitMap: Record<string, boolean> = {};

  targets.forEach((target) => {
    let hit = false;
    for (const segment of segments) {
      const { startRow, startCol, endRow, endCol } = segment;

      const minRow = Math.min(startRow, endRow);
      const maxRow = Math.max(startRow, endRow);
      const minCol = Math.min(startCol, endCol);
      const maxCol = Math.max(startCol, endCol);

      // Check if target coordinates fall anywhere along this segment line
      if (
        target.row >= minRow &&
        target.row <= maxRow &&
        target.col >= minCol &&
        target.col <= maxCol
      ) {
        hit = true;
        break;
      }
    }
    targetHitMap[target.id] = hit;
  });

  // Level is completed if there is at least one target and all targets are active
  const levelCompleted =
    targets.length > 0 && targets.every((t) => targetHitMap[t.id] === true);

  return {
    segments,
    targetHitMap,
    levelCompleted,
  };
}
