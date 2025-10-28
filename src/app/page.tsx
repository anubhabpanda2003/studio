"use client";

import * as React from "react";
import { useState } from "react";
import AppHeader from "@/components/layout/app-header";
import JavaEditor from "@/components/editor/java-editor";
import AnalysisPanel from "@/components/visualizer/analysis-panel";
import { analyzeCodeStream } from "@/app/actions";
import type { AlgorithmDetectionOutput } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

const defaultJavaCode = `public class BubbleSortExample {
    // An optimized version of bubble sort
    void bubbleSort(int arr[]) {
        int n = arr.length;
        boolean swapped;
        for (int i = 0; i < n - 1; i++) {
            swapped = false;
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    // swap arr[j] and arr[j+1]
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                }
            }
            // if no two elements were swapped by inner loop, then break
            if (swapped == false)
                break;
        }
    }

    /* A simple function to run the sort */
    public static void main(String args[]) {
        BubbleSortExample ob = new BubbleSortExample();
        int arr[] = {64, 34, 25, 12, 22, 11, 90};
        ob.bubbleSort(arr);
    }
}`;

async function* streamAIResponse<T>(readableStream: ReadableStream<any>): AsyncGenerator<Partial<T>> {
  const reader = readableStream.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      if (buffer.length > 0) {
        try {
          yield JSON.parse(buffer);
        } catch (e) {
          console.warn("Could not parse final chunk of stream:", buffer, e);
        }
      }
      break;
    }
    
    // value can be a Uint8Array or a string depending on the environment.
    buffer += typeof value === 'string' ? value : decoder.decode(value, { stream: true });

    // Handle multiple JSON objects in a single chunk
    let lastIndex = 0;
    while(true) {
        const nextNewline = buffer.indexOf('}', lastIndex);
        if (nextNewline === -1) break;

        const jsonString = buffer.substring(lastIndex, nextNewline + 1);
        
        if (jsonString.trim()) {
            try {
                yield JSON.parse(jsonString);
                // Move buffer past the parsed chunk
                buffer = buffer.substring(nextNewline + 1);
                lastIndex = 0;
            } catch(e) {
                // Incomplete JSON object, wait for more data
                lastIndex = nextNewline + 1;
            }
        } else {
             // Empty string, just advance
             buffer = buffer.substring(nextNewline + 1);
             lastIndex = 0;
        }
    }
  }
}


export default function Home() {
  const [code, setCode] = useState<string>(defaultJavaCode);
  const [analysisResult, setAnalysisResult] = useState<AlgorithmDetectionOutput | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleRunAnalysis = async () => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const stream = await analyzeCodeStream(code);
      let finalResult: Partial<AlgorithmDetectionOutput> = {};

      for await (const partialResult of streamAIResponse<AlgorithmDetectionOutput>(stream)) {
        // Merge partial results into the current state for a smooth update
        setAnalysisResult(current => ({ ...current, ...partialResult } as AlgorithmDetectionOutput));
        finalResult = { ...finalResult, ...partialResult };
      }
      
      // After streaming is complete, check the final result
      if (finalResult && !finalResult.algorithmDetected) {
        toast({
            title: "Analysis Complete",
            description: "No supported algorithm detected for visualization.",
        });
      }

    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      <AppHeader onRun={handleRunAnalysis} isLoading={isLoading} />
      <main className="flex-1 grid grid-cols-1 md:grid-cols-2 min-h-0">
        <div className="flex flex-col h-full overflow-y-auto">
          <JavaEditor code={code} onCodeChange={setCode} />
        </div>
        <div className="h-full overflow-y-auto border-l border-border">
          <AnalysisPanel
            analysisResult={analysisResult}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </main>
    </div>
  );
}