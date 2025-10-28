"use server";

import { detectAndVisualizeAlgorithm } from "@/ai/flows/algorithm-detection-visualization";

export async function analyzeCodeStream(code: string): Promise<ReadableStream> {
  if (!code) {
    throw new Error("Code cannot be empty.");
  }

  try {
    const stream = await detectAndVisualizeAlgorithm({ javaCode: code });

    // Correctly pipe the Genkit stream into a new ReadableStream that Next.js can handle.
    const readableStream = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          controller.enqueue(new TextEncoder().encode(JSON.stringify(chunk)));
        }
        controller.close();
      },
    });

    return readableStream;

  } catch (error) {
    console.error("Error analyzing code with GenAI:", error);
    throw new Error("Failed to analyze code. The AI model may be temporarily unavailable.");
  }
}
