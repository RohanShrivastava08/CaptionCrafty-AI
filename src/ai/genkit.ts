import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-3.8-flash',
});

/** Use a lightweight model only when the primary provider reports unavailability. */
export async function withModelFallback<T>(primary: () => Promise<T>, fallback: () => Promise<T>): Promise<T> {
  try {
    return await primary();
  } catch (error) {
    const status = (error as {status?: number; statusCode?: number})?.status
      ?? (error as {statusCode?: number})?.statusCode;
    const message = error instanceof Error ? error.message : String(error);
    if (status !== 503 && !/\b503\b|Service Unavailable|high demand/i.test(message)) throw error;
    console.warn('Gemini primary model unavailable; trying Flash-Lite once.');
    return await fallback();
  }
}
