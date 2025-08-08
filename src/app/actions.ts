'use server';

import { suggestEmotionalTags } from '@/ai/flows/suggest-emotional-tags';

export async function handleSuggestTags(blogPostContent: string): Promise<{ success: boolean, tags?: string[], error?: string }> {
  try {
    const result = await suggestEmotionalTags({ blogPostContent });
    return { success: true, tags: result.suggestedTags };
  } catch (error) {
    console.error('Error suggesting tags:', error);
    return { success: false, error: 'An unexpected error occurred.' };
  }
}
