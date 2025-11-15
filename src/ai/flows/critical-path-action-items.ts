'use server';

/**
 * @fileOverview Analyzes the critical path and uses AI to highlight actionable tasks that need immediate attention.
 *
 * - criticalPathActionItems - A function that returns action items for the critical path.
 * - CriticalPathActionItemsInput - The input type for the criticalPathActionItems function.
 * - CriticalPathActionItemsOutput - The return type for the criticalPathActionItems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CriticalPathActionItemsInputSchema = z.object({
  criticalPath: z
    .string()
    .describe(
      'The critical path of the project, as a string. Should contain tasks and their dependencies.'
    ),
  delayedIssues: z
    .string()
    .describe('A list of delayed issues that are affecting the project.'),
});
export type CriticalPathActionItemsInput = z.infer<
  typeof CriticalPathActionItemsInputSchema
>;

const CriticalPathActionItemsOutputSchema = z.object({
  actionItems: z
    .string()
    .describe(
      'A list of actionable tasks that need immediate attention, highlighted by the AI.'
    ),
});
export type CriticalPathActionItemsOutput = z.infer<
  typeof CriticalPathActionItemsOutputSchema
>;

export async function criticalPathActionItems(
  input: CriticalPathActionItemsInput
): Promise<CriticalPathActionItemsOutput> {
  return criticalPathActionItemsFlow(input);
}

const criticalPathActionItemsPrompt = ai.definePrompt({
  name: 'criticalPathActionItemsPrompt',
  input: {schema: CriticalPathActionItemsInputSchema},
  output: {schema: CriticalPathActionItemsOutputSchema},
  prompt: `You are an AI project management assistant.

You are provided with the critical path of a project and a list of delayed issues.

Your task is to analyze the critical path and highlight specific, actionable tasks that need immediate attention due to delays or dependencies. Focus on tasks where slack = 0, i.e. ones which are on the critical path.

Critical Path: {{{criticalPath}}}
Delayed Issues: {{{delayedIssues}}}

Action Items:`,
});

const criticalPathActionItemsFlow = ai.defineFlow(
  {
    name: 'criticalPathActionItemsFlow',
    inputSchema: CriticalPathActionItemsInputSchema,
    outputSchema: CriticalPathActionItemsOutputSchema,
  },
  async input => {
    const {output} = await criticalPathActionItemsPrompt(input);
    return output!;
  }
);
