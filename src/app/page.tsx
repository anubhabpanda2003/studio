"use client";

import * as React from "react";
import { useState } from "react";
import AppHeader from "@/components/layout/app-header";
import JavaEditor from "@/components/editor/java-editor";
import AnalysisPanel from "@/components/visualizer/analysis-panel";
import { analyzeCode } from "@/app/actions";
import type { AlgorithmDetectionOutput } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

const defaultJavaCode = `public class BubbleSortExample {
    void bubbleSort(int arr[]) {
        int n = arr.length;
        for (int i = 0; i < n-1; i++)
            for (int j = 0; j < n-i-1; j++)
                if (arr[j] > arr[j+1])
                {
                    int temp = arr[j];
                    arr[j] = arr[j+1];
                    arr[j+1] = temp;
                }
    }
}`;

export const maxDuration = 120; // 2 minutes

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
      const result = await analyzeCode(code);
      setAnalysisResult(result);
      
      if (result && !result.algorithmDetected) {
        toast({
            title: "Analysis Complete",
            description: "No supported algorithm detected for visualization.",
        });
      }

    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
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
