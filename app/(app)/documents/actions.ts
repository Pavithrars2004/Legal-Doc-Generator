'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { generateDocument } from '@/ai/document-generation-flow';
import type { GenerateDocumentInput } from '@/ai/schemas';

export async function generateDocumentChat(input: GenerateDocumentInput) {
    try {
        const result = await generateDocument(input);
        return {
            document: result.document,
            reply: result.reply,
            error: null,
        }
    } catch (e: any) {
        console.error(e);
        return {
            document: null,
            reply: "Sorry, I encountered an error. Please try again.",
            error: e.message,
        }
    }
}


export async function suggestClause(prompt: string) {
  // Simulate AI call
  await new Promise((res) => setTimeout(res, 1500));

  if (!prompt) {
    return {
      error: 'Please provide a topic for the clause.',
      suggestion: null,
    };
  }

  return {
    error: null,
    suggestion: `Based on your request for a clause about "${prompt}", here is a suggestion: "The tenant agrees to not keep any pets on the property without the prior written consent of the landlord. If consent is granted, an additional pet deposit of [Amount] shall be required." This is a sample clause and should be reviewed by a legal professional.`,
  };
}
