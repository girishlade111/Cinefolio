//Movie recommendation flow
'use server';

/**
 * @fileOverview Recommends movies based on viewing history.
 *
 * - getMovieRecommendations - A function that returns movie recommendations.
 * - GetMovieRecommendationsInput - The input type for the getMovieRecommendations function.
 * - GetMovieRecommendationsOutput - The return type for the getMovieRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetMovieRecommendationsInputSchema = z.object({
  viewingHistory: z
    .array(z.string())
    .describe('An array of movie titles the user has watched.'),
});
export type GetMovieRecommendationsInput = z.infer<
  typeof GetMovieRecommendationsInputSchema
>;

const GetMovieRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('An array of recommended movie titles.'),
});
export type GetMovieRecommendationsOutput = z.infer<
  typeof GetMovieRecommendationsOutputSchema
>;

export async function getMovieRecommendations(
  input: GetMovieRecommendationsInput
): Promise<GetMovieRecommendationsOutput> {
  return movieRecommendationsFlow(input);
}

const thirdPartyTrendDataTool = ai.defineTool({
  name: 'getThirdPartyTrendData',
  description:
    'Retrieves viewing trend data from a third-party service to help guide recommendations.',
  inputSchema: z.object({
    genre: z.string().describe('The genre of the movies being considered.'),
  }),
  outputSchema: z.array(z.string()).describe('List of trending movies'),
},
async (input) => {
    // Placeholder implementation for demonstration purposes.
    // In a real application, this would fetch data from a third-party service.
    // The specifics of how data is consumed will vary greatly depending on the API and its implementation.
    console.log("Calling getThirdPartyTrendData tool with input:", input);

    return [
      `Trending ${input.genre} Movie 1`,
      `Trending ${input.genre} Movie 2`,
    ];
  }
);

const prompt = ai.definePrompt({
  name: 'movieRecommendationsPrompt',
  input: {schema: GetMovieRecommendationsInputSchema},
  output: {schema: GetMovieRecommendationsOutputSchema},
  tools: [thirdPartyTrendDataTool],
  prompt: `Based on the user's viewing history:

  {{#each viewingHistory}}- {{{this}}}
  {{/each}}

  Recommend movies they might enjoy. Consider using the getThirdPartyTrendData tool for popular movies in related genres.
`,
});

const movieRecommendationsFlow = ai.defineFlow(
  {
    name: 'movieRecommendationsFlow',
    inputSchema: GetMovieRecommendationsInputSchema,
    outputSchema: GetMovieRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
