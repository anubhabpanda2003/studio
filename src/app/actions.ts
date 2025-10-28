"use server";

import { detectAndVisualizeAlgorithm } from "@/ai/flows/algorithm-detection-visualization";
import type { AlgorithmDetectionOutput } from "@/lib/types";

export async function analyzeCodeStream(code: string): Promise<ReadableStream<any>> {
  if (!code) {
    throw new Error("Code cannot be empty.");
  }

  try {
    // Directly call the flow function which is configured to return a stream.
    const resultStream = await detectAndVisualizeAlgorithm({ javaCode: code });
    return resultStream;
  } catch (error) {
    console.error("Error analyzing code with GenAI:", error);
    // In case of an error, we can't return a stream, so we throw.
    // The client-side will catch this.
    throw new Error("Failed to analyze code. The AI model may be temporarily unavailable.");
  }
}
