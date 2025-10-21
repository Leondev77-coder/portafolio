'use server';

/**
 * @fileOverview Highlights the SmartShop project's AI-driven recommendation system.
 *
 * - getSmartShopRecommendation - A function that returns information regarding the SmartShop project’s AI-driven recommendations.
 * - SmartShopRecommendationInput - The input type for the getSmartShopRecommendation function.
 * - SmartShopRecommendationOutput - The return type for the getSmartShopRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartShopRecommendationInputSchema = z.object({
  visitorProfile: z
    .string()
    .describe(
      'The profile of the visitor, including their browsing history, past purchases, and preferences.'
    ),
});
export type SmartShopRecommendationInput = z.infer<typeof SmartShopRecommendationInputSchema>;

const SmartShopRecommendationOutputSchema = z.object({
  recommendationSummary: z
    .string()
    .describe(
      'A summary of the AI-powered recommendation system used in the SmartShop project and how it personalizes the user shopping experience.'
    ),
});
export type SmartShopRecommendationOutput = z.infer<typeof SmartShopRecommendationOutputSchema>;

export async function getSmartShopRecommendation(
  input: SmartShopRecommendationInput
): Promise<SmartShopRecommendationOutput> {
  return smartShopRecommendationFlow(input);
}

const smartShopRecommendationPrompt = ai.definePrompt({
  name: 'smartShopRecommendationPrompt',
  input: {schema: SmartShopRecommendationInputSchema},
  output: {schema: SmartShopRecommendationOutputSchema},
  prompt: `You are an AI expert describing the SmartShop project for a developer portfolio.

  The SmartShop project is an e-commerce platform with a system of personalized recommendations using machine learning.

  Given the following visitor profile, describe the recommendation system and how it enhances the user experience:

  Visitor Profile: {{{visitorProfile}}}
  `,
});

const smartShopRecommendationFlow = ai.defineFlow(
  {
    name: 'smartShopRecommendationFlow',
    inputSchema: SmartShopRecommendationInputSchema,
    outputSchema: SmartShopRecommendationOutputSchema,
  },
  async input => {
    const {output} = await smartShopRecommendationPrompt(input);
    return output!;
  }
);
