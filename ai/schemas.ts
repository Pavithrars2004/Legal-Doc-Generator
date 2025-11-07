import { z } from 'zod';

const MessageSchema = z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string(),
});

export const GenerateDocumentInputSchema = z.object({
  documentType: z
    .string()
    .describe('The type of legal document being created (e.g., Lease Agreement).'),
  history: z.array(MessageSchema).describe("The chat history."),
  prompt: z.string().describe("The latest user prompt."),
});
export type GenerateDocumentInput = z.infer<typeof GenerateDocumentInputSchema>;

export const GenerateDocumentOutputSchema = z.object({
  reply: z.string().describe("The chatbot's reply to the user's prompt."),
  document: z
    .string()
    .describe('The full, updated legal document text based on the entire conversation.'),
});
export type GenerateDocumentOutput = z.infer<typeof GenerateDocumentOutputSchema>;