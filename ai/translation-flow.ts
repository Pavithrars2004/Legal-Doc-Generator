'use server';
/**
 * @fileOverview A text translation AI flow.
 *
 * - translateText - A function that translates text to a target language.
 * - TranslateTextInput - The input type for the translateText function.
 * - TranslateTextOutput - The return type for the translateText function.
 */

import { z } from 'zod';

const TranslateTextInputSchema = z.object({
  text: z.string().describe('The text to be translated.'),
  targetLanguage: z.string().describe('The target language for translation (e.g., "Spanish", "French").'),
});
export type TranslateTextInput = z.infer<typeof TranslateTextInputSchema>;

const TranslateTextOutputSchema = z.object({
  translatedText: z.string().describe('The translated text.'),
});
export type TranslateTextOutput = z.infer<typeof TranslateTextOutputSchema>;

const API_KEY = 'AIzaSyALf_K3xBwwcz-fmQSKzfYZav1MWnS8sNs';
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${API_KEY}`;


export async function translateText(input: TranslateTextInput): Promise<TranslateTextOutput> {
  const { text, targetLanguage } = input;
  
  const prompt = `Translate the following text to ${targetLanguage}. Only return the translated text.

Text: ${text}
`;

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }],
        generationConfig: {
          response_mime_type: "application/json",
          response_schema: {
            type: 'OBJECT',
            properties: {
              translatedText: { type: 'STRING' }
            }
          }
        }
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`API Error: ${response.statusText}`, errorBody);
      throw new Error(`Failed to fetch from translation API. Status: ${response.status}. Body: ${errorBody}`);
    }

    const data = await response.json();
    
    // The response from the API is a stringified JSON in the text part, we need to parse it.
    const content = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!content) {
      throw new Error('Invalid response structure from translation API');
    }
    
    const parsedContent = JSON.parse(content);
    const validatedOutput = TranslateTextOutputSchema.parse(parsedContent);
    return validatedOutput;

  } catch (error) {
    console.error('Translation failed:', error);
    // Fallback to original text on error
    return { translatedText: text };
  }
}
