'use server';

/**
 * @fileOverview A flow that detects algorithms in Java code and triggers visualizations.
 *
 * - detectAndVisualizeAlgorithm - Detects and visualizes algorithms in Java code.
 * - AlgorithmDetectionInput - The input type for the detectAndVisualizeAlgorithm function.
 * - AlgorithmDetectionOutput - The return type for the detectAndVisualizeAlgorithm function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AlgorithmDetectionInputSchema = z.object({
  javaCode: z.string().describe('The Java code to analyze.'),
});
export type AlgorithmDetectionInput = z.infer<typeof AlgorithmDetectionInputSchema>;

const AlgorithmDetectionOutputSchema = z.object({
  algorithmDetected: z.string().describe('The algorithm detected in the code, if any.  Null if no supported algorithm is detected.').optional(),
  explanation: z.string().describe('An explanation of the detected algorithm.').optional(),
  visualizationData: z.string().optional().describe('Data needed to visualize the algorithm, in a format suitable for D3.js or React-Flow. Only populated if algorithmDetected is non-null.'),
});
export type AlgorithmDetectionOutput = z.infer<typeof AlgorithmDetectionOutputSchema>;

export async function detectAndVisualizeAlgorithm(input: AlgorithmDetectionInput): Promise<AlgorithmDetectionOutput> {
  return detectAndVisualizeAlgorithmFlow(input);
}

export async function detectAndVisualizeAlgorithmStream(input: AlgorithmDetectionInput): Promise<ReadableStream<AlgorithmDetectionOutput>> {
    const { stream } = detectAndVisualizeAlgorithmFlow(input, { stream: true });
    return stream;
}

const algorithmDetectionPrompt = ai.definePrompt({
  name: 'algorithmDetectionPrompt',
  input: {schema: AlgorithmDetectionInputSchema},
  output: {schema: AlgorithmDetectionOutputSchema},
  prompt: `You are an expert in algorithm analysis and visualization.

  Given the following Java code, determine if it implements a known algorithm.

  If a known algorithm is detected, identify the algorithm, provide a brief explanation, and generate data that can be used to visualize its execution using D3.js or React-Flow.

  If no known algorithm is detected, set algorithmDetected to null and leave other fields blank.

  Supported Algorithms: Bubble Sort

  Java Code:
  {{javaCode}}

  Output your response as a JSON object conforming to the following schema:
  ${JSON.stringify(AlgorithmDetectionOutputSchema.shape, null, 2)}`,
});

const detectAndVisualizeAlgorithmFlow = ai.defineFlow(
  {
    name: 'detectAndVisualizeAlgorithmFlow',
    inputSchema: AlgorithmDetectionInputSchema,
    outputSchema: AlgorithmDetectionOutputSchema,
  },
  async (input, streamingCallback) => {
    
    if (streamingCallback) {
        const {stream, response} = await algorithmDetectionPrompt(input, {stream: true});
        for await (const chunk of stream) {
            streamingCallback(chunk);
        }
        return (await response).output!;
    } else {
        const {output} = await algorithmDetectionPrompt(input);
        return output!;
    }
  }
);
