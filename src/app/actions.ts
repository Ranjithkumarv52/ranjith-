'use server';

import {
  careerSuggestion,
  type CareerSuggestionInput,
  type CareerSuggestionOutput,
} from '@/ai/flows/career-suggestion';
import { careerFormSchema } from '@/lib/schema';

export async function getCareerSuggestions(
  input: CareerSuggestionInput
): Promise<CareerSuggestionOutput> {
  const parsedInput = careerFormSchema.safeParse(input);

  if (!parsedInput.success) {
    throw new Error('Invalid input provided.');
  }

  try {
    const suggestions = await careerSuggestion(parsedInput.data);
    return suggestions;
  } catch (error) {
    console.error('Error getting career suggestions:', error);
    throw new Error('Failed to get career suggestions from AI.');
  }
}
