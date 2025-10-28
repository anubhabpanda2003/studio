"use server";

import { detectAndVisualizeAlgorithm } from "@/ai/flows/algorithm-detection-visualization";

export async function analyzeCodeStream(code: string): Promise<ReadableStream> {
  if (!code) {
    throw new Error("Code cannot be empty.");
  }

  try {
    const stream = await detectAndVisualizeAlgorithm({ javaCode: code });

    const readableStream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        for await (const chunk of stream) {
          controller.enqueue(encoder.encode(JSON.stringify(chunk)));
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
