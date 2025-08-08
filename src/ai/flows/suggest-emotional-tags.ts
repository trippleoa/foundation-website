'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting emotional tags for a blog post.
 *
 * - `suggestEmotionalTags`:  A function that takes blog post content as input and returns a list of suggested emotional tags.
 * - `SuggestEmotionalTagsInput`: The input type for the suggestEmotionalTags function.
 * - `SuggestEmotionalTagsOutput`: The return type for the suggestEmotionalTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestEmotionalTagsInputSchema = z.object({
  blogPostContent: z
    .string()
    .describe('The text content of the blog post.'),
});

export type SuggestEmotionalTagsInput = z.infer<typeof SuggestEmotionalTagsInputSchema>;

const SuggestEmotionalTagsOutputSchema = z.object({
  suggestedTags: z
    .array(z.enum(['joyful', 'sad', 'angry', 'disgusted', 'surprised', 'scared', 'neutral']))
    .describe('An array of suggested emotional tags for the blog post.'),
});

export type SuggestEmotionalTagsOutput = z.infer<typeof SuggestEmotionalTagsOutputSchema>;

export async function suggestEmotionalTags(input: SuggestEmotionalTagsInput): Promise<SuggestEmotionalTagsOutput> {
  return suggestEmotionalTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestEmotionalTagsPrompt',
  input: {schema: SuggestEmotionalTagsInputSchema},
  output: {schema: SuggestEmotionalTagsOutputSchema},
  prompt: `You are an AI assistant designed to suggest emotional tags for blog posts. Analyze the content of the blog post and suggest the most relevant emotional tags from the following list: joyful, sad, angry, disgusted, surprised, scared, or neutral.

Blog Post Content:
{{{blogPostContent}}}

Suggested Tags:`,
});

const suggestEmotionalTagsFlow = ai.defineFlow(
  {
    name: 'suggestEmotionalTagsFlow',
    inputSchema: SuggestEmotionalTagsInputSchema,
    outputSchema: SuggestEmotionalTagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
