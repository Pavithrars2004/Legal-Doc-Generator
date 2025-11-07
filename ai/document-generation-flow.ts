'use server';

/**
 * @fileOverview AI-powered document generation flow that creates a legal document via a chat interface.
 */

import { ai } from '@/ai/genkit';
import {
  GenerateDocumentInputSchema,
  GenerateDocumentOutputSchema,
  type GenerateDocumentInput
} from '@/ai/schemas';


const prompt = ai.definePrompt({
  name: 'generateDocumentPrompt',
  input: { schema: GenerateDocumentInputSchema },
  output: { schema: GenerateDocumentOutputSchema },
  prompt: `You are an AI assistant helping a user draft a legal document.
The user wants to create a "{{documentType}}".

You will engage in a conversation with the user to gather all necessary details.
After each user prompt, you must:
1.  Provide a concise, friendly reply to acknowledge their input and ask for any other necessary information.
2.  Regenerate the ENTIRE document from scratch, incorporating all the information gathered from the beginning of the conversation.

CONVERSATION HISTORY:
{{#each history}}
  **{{role}}**: {{content}}
{{/each}}

Based on the latest user prompt and the entire history, provide a reply and the updated document.
If the document is not yet complete, use placeholders like "[Landlord's Name]" or "[Lease Start Date]" for missing information.
Start the document with a title, like "# {{documentType}}".
Format the document with markdown. Use headings, bold text, and lists to make it readable.
`,
});

const generateDocumentFlow = ai.defineFlow(
  {
    name: 'generateDocumentFlow',
    inputSchema: GenerateDocumentInputSchema,
    outputSchema: GenerateDocumentOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

export async function generateDocument(input: GenerateDocumentInput) {
    return await generateDocumentFlow(input);
}