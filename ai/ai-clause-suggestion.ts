'use server';

/**
 * @fileOverview AI-powered clause suggestion flow for legal documents.
 *
 * - suggestClauses - A function that suggests relevant clauses based on document type and user input.
 * - SuggestClausesInput - The input type for the suggestClauses function.
 * - SuggestClausesOutput - The return type for the suggestClauses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestClausesInputSchema = z.object({
  documentType: z
    .string()
    .describe('The type of legal document being created (e.g., lease agreement, job agreement).'),
  userInput: z.string().describe('The user input describing the details and clauses desired in the document.'),
});
export type SuggestClausesInput = z.infer<typeof SuggestClausesInputSchema>;

const SuggestClausesOutputSchema = z.object({
  suggestedClauses: z.array(z.string()).describe('An array of suggested legal clauses based on the input.'),
});
export type SuggestClausesOutput = z.infer<typeof SuggestClausesOutputSchema>;

export async function suggestClauses(input: SuggestClausesInput): Promise<SuggestClausesOutput> {
  return suggestClausesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestClausesPrompt',
  input: {schema: SuggestClausesInputSchema},
  output: {schema: SuggestClausesOutputSchema},
  prompt: `You are an AI assistant specialized in suggesting legal clauses for various types of legal documents.

  Based on the document type and user input provided, suggest relevant and legally sound clauses to be included in the document.
  Incorporate only appropriate pieces of advice.

  Document Type: {{{documentType}}}
  User Input: {{{userInput}}}

  Suggested Clauses:
  `,
});

const suggestClausesFlow = ai.defineFlow(
  {
    name: 'suggestClausesFlow',
    inputSchema: SuggestClausesInputSchema,
    outputSchema: SuggestClausesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
