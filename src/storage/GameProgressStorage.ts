import { createMMKV } from 'react-native-mmkv';
import { levels } from '../levels';

const storage = createMMKV({
  id: 'laser-grid-user-progress',
});

const KEYS = {
  COMPLETED_LEVEL_IDS: 'completed_level_ids',
  HIGHEST_UNLOCKED_LEVEL_INDEX: 'highest_unlocked_level_index',
};

export interface GameProgress {
  completedLevelIds: string[];
  highestUnlockedLevelIndex: number;
}

/**
 * Service handling local progress persistence via MMKV.
 * The UI components must NOT call MMKV directly.
 */
export const GameProgressStorage = {
  /**
   * Fetch current game progress from storage.
   * Default state: Level 1 (index 0) unlocked, no levels completed.
   */
  getProgress(): GameProgress {
    try {
      const completedRaw = storage.getString(KEYS.COMPLETED_LEVEL_IDS);
      const completedLevelIds: string[] = completedRaw
        ? (JSON.parse(completedRaw) as string[])
        : [];

      const highestUnlockedRaw = storage.getNumber(
        KEYS.HIGHEST_UNLOCKED_LEVEL_INDEX
      );
      const highestUnlockedLevelIndex =
        typeof highestUnlockedRaw === 'number' && highestUnlockedRaw >= 0
          ? highestUnlockedRaw
          : 0;

      return {
        completedLevelIds,
        highestUnlockedLevelIndex,
      };
    } catch (error) {
      console.error('Failed to read game progress from MMKV:', error);
      return {
        completedLevelIds: [],
        highestUnlockedLevelIndex: 0,
      };
    }
  },

  /**
   * Check if a specific level ID is completed.
   */
  isLevelCompleted(levelId: string): boolean {
    const { completedLevelIds } = this.getProgress();
    return completedLevelIds.includes(levelId);
  },

  /**
   * Check if a specific level index is unlocked.
   */
  isLevelUnlocked(levelIndex: number): boolean {
    const { highestUnlockedLevelIndex } = this.getProgress();
    return levelIndex <= highestUnlockedLevelIndex;
  },

  /**
   * Mark a level as completed and unlock the next level in progression sequence.
   */
  markLevelCompleted(completedLevelId: string): GameProgress {
    try {
      const currentProgress = this.getProgress();

      const updatedCompletedIds = currentProgress.completedLevelIds.includes(
        completedLevelId
      )
        ? currentProgress.completedLevelIds
        : [...currentProgress.completedLevelIds, completedLevelId];

      const completedLevelIndex = levels.findIndex(
        (l) => l.id === completedLevelId
      );

      let updatedHighestUnlockedIndex = currentProgress.highestUnlockedLevelIndex;

      if (completedLevelIndex !== -1) {
        const nextLevelIndex = completedLevelIndex + 1;
        if (
          nextLevelIndex < levels.length &&
          nextLevelIndex > updatedHighestUnlockedIndex
        ) {
          updatedHighestUnlockedIndex = nextLevelIndex;
        }
      }

      storage.set(
        KEYS.COMPLETED_LEVEL_IDS,
        JSON.stringify(updatedCompletedIds)
      );
      storage.set(
        KEYS.HIGHEST_UNLOCKED_LEVEL_INDEX,
        updatedHighestUnlockedIndex
      );

      return {
        completedLevelIds: updatedCompletedIds,
        highestUnlockedLevelIndex: updatedHighestUnlockedIndex,
      };
    } catch (error) {
      console.error('Failed to save game progress to MMKV:', error);
      return this.getProgress();
    }
  },

  /**
   * Reset game progress to initial state (for testing/debugging).
   */
  resetProgress(): GameProgress {
    try {
      storage.remove(KEYS.COMPLETED_LEVEL_IDS);
      storage.remove(KEYS.HIGHEST_UNLOCKED_LEVEL_INDEX);
    } catch (error) {
      console.error('Failed to reset game progress in MMKV:', error);
    }
    return {
      completedLevelIds: [],
      highestUnlockedLevelIndex: 0,
    };
  },
};
