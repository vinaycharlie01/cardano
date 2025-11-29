'use server';

/**
 * @fileOverview Generates a risk score for a given Cardano wallet address based on AI analysis of its transaction history.
 *
 * - generateWalletRiskScore - A function that generates a risk score for a Cardano wallet address.
 * - GenerateWalletRiskScoreInput - The input type for the generateWalletRiskScore function.
 * - GenerateWalletRiskScoreOutput - The return type for the generateWalletRiskScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWalletRiskScoreInputSchema = z.object({
  walletAddress: z.string().describe('The Cardano wallet address to analyze.'),
});
export type GenerateWalletRiskScoreInput = z.infer<typeof GenerateWalletRiskScoreInputSchema>;

const GenerateWalletRiskScoreOutputSchema = z.object({
  riskScore: z
    .number()
    .min(0)
    .max(100)
    .describe(
      'The risk score (0-100) based on the AI analysis of the wallet activity.'
    ),
});
export type GenerateWalletRiskScoreOutput = z.infer<typeof GenerateWalletRiskScoreOutputSchema>;

export async function generateWalletRiskScore(
  input: GenerateWalletRiskScoreInput
): Promise<GenerateWalletRiskScoreOutput> {
  return generateWalletRiskScoreFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWalletRiskScorePrompt',
  input: {schema: GenerateWalletRiskScoreInputSchema},
  output: {schema: GenerateWalletRiskScoreOutputSchema},
  prompt: `You are an AI agent specializing in Cardano wallet risk analysis. Analyze the provided Cardano wallet address and generate a risk score between 0 and 100, where 0 indicates minimal risk and 100 indicates maximal risk. Take into account transaction history, interactions with known risky contracts, and any suspicious patterns. The wallet address is: {{{walletAddress}}}. Return ONLY a number between 0 and 100. The risk score is: `,
});

const generateWalletRiskScoreFlow = ai.defineFlow(
  {
    name: 'generateWalletRiskScoreFlow',
    inputSchema: GenerateWalletRiskScoreInputSchema,
    outputSchema: GenerateWalletRiskScoreOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
