'use server';
/**
 * @fileOverview A Gen-Z-themed motivation generator AI agent.
 *
 * - generateMotivation - A function that generates motivational affirmations.
 * - GenerateMotivationInput - The input type for the generateMotivation function.
 * - GenerateMotivationOutput - The return type for the generateMotivation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMotivationInputSchema = z.object({
  userHistory: z.string().describe('The user task completion history.'),
});
export type GenerateMotivationInput = z.infer<typeof GenerateMotivationInputSchema>;

const GenerateMotivationOutputSchema = z.object({
  affirmation: z.string().describe('A Gen-Z-themed motivational affirmation.'),
});
export type GenerateMotivationOutput = z.infer<typeof GenerateMotivationOutputSchema>;

export async function generateMotivation(input: GenerateMotivationInput): Promise<GenerateMotivationOutput> {
  return generateMotivationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMotivationPrompt',
  input: {schema: GenerateMotivationInputSchema},
  output: {schema: GenerateMotivationOutputSchema},
  prompt: `You are a Gen-Z motivation guru. Generate a motivational affirmation based on the user's task completion history.

If the user has been consistently completing tasks, provide a gentle and encouraging affirmation.
If the user has been struggling to complete tasks, provide a more intense and direct affirmation to kick them into gear.

Task Completion History: {{{userHistory}}}`,
});

const generateMotivationFlow = ai.defineFlow(
  {
    name: 'generateMotivationFlow',
    inputSchema: GenerateMotivationInputSchema,
    outputSchema: GenerateMotivationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return { affirmation: output! };
  }
);
