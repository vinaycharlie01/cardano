'use server';
/**
 * @fileOverview An AI agent that detects suspicious patterns in a Cardano wallet's transaction history.
 *
 * - detectSuspiciousPatterns - A function that handles the detection of suspicious patterns in wallet activity.
 * - DetectSuspiciousPatternsInput - The input type for the detectSuspiciousPatterns function.
 * - DetectSuspiciousPatternsOutput - The return type for the detectSuspiciousPatterns function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectSuspiciousPatternsInputSchema = z.object({
  walletAddress: z
    .string()
    .describe('The Cardano wallet address to analyze for suspicious patterns.'),
});
export type DetectSuspiciousPatternsInput = z.infer<typeof DetectSuspiciousPatternsInputSchema>;

const DetectSuspiciousPatternsOutputSchema = z.object({
  patterns: z
    .array(z.string())
    .describe(
      'A list of suspicious patterns detected in the wallet activity, such as unusual transfers or interactions with risky contracts.'
    ),
  riskScore: z
    .number()
    .describe('A risk score (0-100) based on the AI analysis of the wallet activity.'),
  recommendations: z
    .array(z.string())
    .describe(
      'AI-driven recommendations based on the risk analysis, such as avoiding flagged addresses or enabling enhanced monitoring.'
    ),
});
export type DetectSuspiciousPatternsOutput = z.infer<typeof DetectSuspiciousPatternsOutputSchema>;

export async function detectSuspiciousPatterns(
  input: DetectSuspiciousPatternsInput
): Promise<DetectSuspiciousPatternsOutput> {
  return detectSuspiciousPatternsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectSuspiciousPatternsPrompt',
  input: {schema: DetectSuspiciousPatternsInputSchema},
  output: {schema: DetectSuspiciousPatternsOutputSchema},
  prompt: `You are an AI-powered compliance agent specializing in detecting suspicious activity in Cardano wallets.

  Analyze the provided wallet address and identify any suspicious patterns in its transaction history. Provide a risk score (0-100) and recommendations based on your analysis.

  Wallet Address: {{{walletAddress}}}

  Output the suspicious patterns, risk score, and recommendations in the requested JSON format.
  Consider factors such as unusual transfer amounts, rapid fund movement, interaction with known risky contracts, and any other relevant indicators of potential illicit activity.

  Be concise and focus on the most relevant patterns and recommendations.
  `,
});

const detectSuspiciousPatternsFlow = ai.defineFlow(
  {
    name: 'detectSuspiciousPatternsFlow',
    inputSchema: DetectSuspiciousPatternsInputSchema,
    outputSchema: DetectSuspiciousPatternsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
