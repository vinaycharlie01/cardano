'use server';
/**
 * @fileOverview AI-driven recommendations based on the risk analysis.
 *
 * - provideAIRecommendations - A function that provides AI recommendations based on risk analysis.
 * - ProvideAIRecommendationsInput - The input type for the provideAIRecommendations function.
 * - ProvideAIRecommendationsOutput - The return type for the provideAIRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideAIRecommendationsInputSchema = z.object({
  riskScore: z.number().describe('The risk score of the wallet (0-100).'),
  patternsDetected: z
    .array(z.string())
    .describe('List of suspicious patterns detected in the wallet activity.'),
});
export type ProvideAIRecommendationsInput = z.infer<
  typeof ProvideAIRecommendationsInputSchema
>;

const ProvideAIRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('AI-driven recommendations based on the risk analysis.'),
});
export type ProvideAIRecommendationsOutput = z.infer<
  typeof ProvideAIRecommendationsOutputSchema
>;

export async function provideAIRecommendations(
  input: ProvideAIRecommendationsInput
): Promise<ProvideAIRecommendationsOutput> {
  return provideAIRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideAIRecommendationsPrompt',
  input: {schema: ProvideAIRecommendationsInputSchema},
  output: {schema: ProvideAIRecommendationsOutputSchema},
  prompt: `You are an AI assistant that provides recommendations based on the risk analysis of a Cardano wallet.

Risk Score: {{{riskScore}}}
Patterns Detected:
{{#each patternsDetected}}
- {{{this}}}
{{/each}}

Recommendations:
`,
});

const provideAIRecommendationsFlow = ai.defineFlow(
  {
    name: 'provideAIRecommendationsFlow',
    inputSchema: ProvideAIRecommendationsInputSchema,
    outputSchema: ProvideAIRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
