"use server";

import { detectAndVisualizeAlgorithm, detectAndVisualizeAlgorithmStream } from "@/ai/flows/algorithm-detection-visualization";
import type { AlgorithmDetectionOutput } from "@/lib/types";

export async function analyzeCode(code: string): Promise<AlgorithmDetectionOutput> {
  if (!code) {
    throw new Error("Code cannot be empty.");
  }

  try {
    const result = await detectAndVisualizeAlgorithm({ javaCode: code });
    return result;
  } catch (error) {
    console.error("Error analyzing code with GenAI:", error);
    throw new Error("Failed to analyze code. The AI model may be temporarily unavailable.");
  }
}

export async function analyzeCodeStream(code: string): Promise<ReadableStream<AlgorithmDetectionOutput>> {
  if (!code) {
    throw new Error("Code cannot be empty.");
  }

  try {
    const stream = await detectAndVisualizeAlgorithmStream({ javaCode: code });
    return stream;
  } catch (error) {
    console.error("Error analyzing code with GenAI:", error);
    throw new Error("Failed to analyze code. The AI model may be temporarily unavailable.");
  }
}
