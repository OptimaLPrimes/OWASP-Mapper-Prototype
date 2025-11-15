'use server';

import {
  criticalPathActionItems,
  type CriticalPathActionItemsInput,
} from '@/ai/flows/critical-path-action-items';

export async function getActionItems(input: CriticalPathActionItemsInput) {
  try {
    const result = await criticalPathActionItems(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('AI action failed:', error);
    return {
      success: false,
      error:
        error instanceof Error ? error.message : 'An unknown error occurred.',
    };
  }
}
