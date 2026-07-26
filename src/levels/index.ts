import { Level } from '../types/level';
import { level1 } from './level1';
import { level2 } from './level2';
import { level3 } from './level3';

/**
 * Array of all available game levels in progression order.
 */
export const levels: Level[] = [level1, level2, level3];

export { level1, level2, level3 };
