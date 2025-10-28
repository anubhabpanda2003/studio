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
  return await detectAndVisualizeAlgorithmFlow(input);
}

const algorithmDetectionPrompt = ai.definePrompt({
  name: 'algorithmDetectionPrompt',
  input: {schema: AlgorithmDetectionInputSchema},
  output: {schema: AlgorithmDetectionOutputSchema},
  prompt: `You are an expert in algorithm analysis and visualization.
  Analyze the provided Java code.
  - If it implements Bubble Sort, set 'algorithmDetected' to 'Bubble Sort', provide an explanation, and generate JSON for the visualization steps.
  - If it implements a recursive Factorial function, set 'algorithmDetected' to 'Factorial', provide an explanation, and generate a JSON tree structure for the recursion tree visualization.
  - If it implements a recursive Fibonacci function, set 'algorithmDetected' to 'Fibonacci', provide an explanation, and generate a JSON tree structure for the recursion tree visualization.
  - If no known algorithm is detected, set 'algorithmDetected' to null.

  Visualization format for Bubble Sort should be:
  {
    "initialArray": [5, 1, 4, 2, 8],
    "steps": [
      { "array": [1, 5, 4, 2, 8], "compare": [0, 1], "swap": true, "sorted_upto": 5 },
      ...
    ]
  }

  Visualization format for Factorial or Fibonacci recursion tree should be a JSON object like this, representing the call stack:
  {
    "tree": {
      "id": "1",
      "call": "functionName(n)",
      "value": result,
      "children": [
        {
          "id": "2",
          "call": "functionName(n-1)",
          "value": childResult,
          "children": [...]
        }
      ]
    }
  }


  Java Code:
  {{{javaCode}}}`,
});

const detectAndVisualizeAlgorithmFlow = ai.defineFlow(
  {
    name: 'detectAndVisualizeAlgorithmFlow',
    inputSchema: AlgorithmDetectionInputSchema,
    outputSchema: AlgorithmDetectionOutputSchema,
  },
  async (input) => {
    const {output} = await algorithmDetectionPrompt(input);
    return output!;
  }
);
