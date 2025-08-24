'use server';

/**
 * @fileOverview Career suggestion AI agent.
 *
 * - careerSuggestion - A function that handles the career suggestion process.
 * - CareerSuggestionInput - The input type for the careerSuggestion function.
 * - CareerSuggestionOutput - The return type for the careerSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerSuggestionInputSchema = z.object({
  name: z.string().describe('The name of the user.'),
  age: z.number().describe('The age of the user.'),
  educationLevel: z
    .enum(['High School', 'Graduate', 'Postgraduate'])
    .describe('The education level of the user.'),
  skills: z.string().describe('The skills of the user, comma separated.'),
  interests: z.string().describe('The interests of the user, comma separated.'),
});

export type CareerSuggestionInput = z.infer<typeof CareerSuggestionInputSchema>;

const CareerSuggestionOutputSchema = z.object({
  suggestions: z
    .array(z.object({career: z.string(), explanation: z.string()}))
    .describe('An array of career suggestions with explanations.'),
});

export type CareerSuggestionOutput = z.infer<typeof CareerSuggestionOutputSchema>;

export async function careerSuggestion(input: CareerSuggestionInput): Promise<CareerSuggestionOutput> {
  return careerSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerSuggestionPrompt',
  input: {schema: CareerSuggestionInputSchema},
  output: {schema: CareerSuggestionOutputSchema},
  prompt: `You are a creative and helpful career counselor. Your goal is to suggest potential career paths based on a user's profile.

You must provide 2 distinct career suggestions based on the information provided below. For each suggestion, include a brief explanation of why it could be a good fit. Be encouraging and open-minded in your suggestions, even if the user's input is minimal.

User Profile:
- Name: {{{name}}}
- Age: {{{age}}}
- Education: {{{educationLevel}}}
- Skills: {{{skills}}}
- Interests: {{{interests}}}
`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_NONE',
      },
    ],
  },
});

const careerSuggestionFlow = ai.defineFlow(
  {
    name: 'careerSuggestionFlow',
    inputSchema: CareerSuggestionInputSchema,
    outputSchema: CareerSuggestionOutputSchema,
  },
  async input => {
    try {
      const {output} = await prompt(input);
      // Ensure we return a valid object, even if the output is nullish
      return output || {suggestions: []};
    } catch (error) {
      console.error('Error in careerSuggestionFlow:', error);
      // On error, return an empty list of suggestions to prevent crashing.
      return {suggestions: []};
    }
  }
);
