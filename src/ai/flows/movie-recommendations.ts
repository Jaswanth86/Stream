'use server';

/**
 * @fileOverview A movie recommendation AI agent.
 *
 * - getMovieRecommendations - A function that handles the movie recommendation process.
 * - GetMovieRecommendationsInput - The input type for the getMovieRecommendations function.
 * - GetMovieRecommendationsOutput - The return type for the getMovieRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetMovieRecommendationsInputSchema = z.object({
  movieId: z.string().describe('The ID of the movie to base recommendations on.'),
});
export type GetMovieRecommendationsInput = z.infer<typeof GetMovieRecommendationsInputSchema>;

const GetMovieRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      id: z.number().describe('The ID of the recommended movie.'),
      title: z.string().describe('The title of the recommended movie.'),
      poster_path: z.string().nullable().describe('The poster path of the recommended movie.'),
    })
  ).describe('A list of recommended movies.'),
});
export type GetMovieRecommendationsOutput = z.infer<typeof GetMovieRecommendationsOutputSchema>;

export async function getMovieRecommendations(input: GetMovieRecommendationsInput): Promise<GetMovieRecommendationsOutput> {
  return getMovieRecommendationsFlow(input);
}

const getMovieRecommendationsTool = ai.defineTool({
  name: 'getRelatedMovies',
  description: 'Retrieves a list of movies related to a given movie ID from the external API.',
  inputSchema: z.object({
    movieId: z.string().describe('The ID of the movie.'),
  }),
  outputSchema: z.array(
    z.object({
      id: z.number().describe('The ID of the recommended movie.'),
      title: z.string().describe('The title of the recommended movie.'),
      poster_path: z.string().nullable().describe('The poster path of the recommended movie.'),
    })
  ),
  async (input) => {
    const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
    const BASE = 'https://api.themoviedb.org/3';
    const url = `${BASE}/movie/${input.movieId}/recommendations?api_key=${API_KEY}`;

    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Failed to fetch related movies: ${res.status} ${res.statusText}`);
      }
      const data = await res.json();
      return data.results.map((movie: any) => ({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path || null, // Handle missing poster paths
      }));
    } catch (error: any) {
      console.error('Error fetching related movies:', error);
      return []; // Return an empty array in case of an error
    }
  },
});

const prompt = ai.definePrompt({
  name: 'getMovieRecommendationsPrompt',
  tools: [getMovieRecommendationsTool],
  input: {schema: GetMovieRecommendationsInputSchema},
  output: {schema: GetMovieRecommendationsOutputSchema},
  prompt: `Based on the current movie (movie ID: {{{movieId}}}), find and recommend other related movies the user might enjoy using the available tools.  Return a JSON array of movie recommendations, including the movie ID, title, and poster path for each.
`,
});

const getMovieRecommendationsFlow = ai.defineFlow(
  {
    name: 'getMovieRecommendationsFlow',
    inputSchema: GetMovieRecommendationsInputSchema,
    outputSchema: GetMovieRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
