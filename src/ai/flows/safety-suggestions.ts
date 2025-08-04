'use server';

/**
 * @fileOverview An AI agent that suggests safe places nearby based on the user's location and crowd-sourced safety data.
 *
 * - getSafetySuggestions - A function that handles the process of generating safety suggestions.
 * - GetSafetySuggestionsInput - The input type for the getSafetySuggestions function.
 * - GetSafetySuggestionsOutput - The return type for the getSafetySuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetSafetySuggestionsInputSchema = z.object({
  latitude: z.number().describe('The latitude of the user.'),
  longitude: z.number().describe('The longitude of the user.'),
  crowdSourceData: z
    .string()
    .describe(
      'Crowd-sourced safety data including safe/unsafe zones and user reviews.'
    ),
});
export type GetSafetySuggestionsInput = z.infer<
  typeof GetSafetySuggestionsInputSchema
>;

const GetSafetySuggestionsOutputSchema = z.object({
  safePlaces: z
    .array(z.string())
    .describe('A list of suggested safe places nearby.'),
  additionalHelp: z.string().describe('Additional help information.'),
  isToolNeeded: z.boolean().describe('Whether or not tool is needed.'),
});
export type GetSafetySuggestionsOutput = z.infer<
  typeof GetSafetySuggestionsOutputSchema
>;

export async function getSafetySuggestions(
  input: GetSafetySuggestionsInput
): Promise<GetSafetySuggestionsOutput> {
  return getSafetySuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'safetySuggestionsPrompt',
  input: {schema: GetSafetySuggestionsInputSchema},
  output: {schema: GetSafetySuggestionsOutputSchema},
  prompt: `You are an AI assistant designed to provide safety suggestions to users based on their location and crowd-sourced safety data.

  Based on the user's location (latitude: {{latitude}}, longitude: {{longitude}}) and the following crowd-sourced safety data: {{crowdSourceData}}, suggest some safe places nearby.

  Return a list of suggested safe places and additional help information. Also, determine if a tool is needed.

  Format your response as a JSON object that matches the following schema:
  ${JSON.stringify(GetSafetySuggestionsOutputSchema.describe())}
  `,
});

const getSafetySuggestionsFlow = ai.defineFlow(
  {
    name: 'getSafetySuggestionsFlow',
    inputSchema: GetSafetySuggestionsInputSchema,
    outputSchema: GetSafetySuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
