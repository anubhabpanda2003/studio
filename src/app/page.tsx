"use client";

import * as React from "react";
import { useState } from "react";
import AppHeader from "@/components/layout/app-header";
import JavaEditor from "@/components/editor/java-editor";
import AnalysisPanel from "@/components/visualizer/analysis-panel";
import { analyzeCode } from "@/app/actions";
import type { AlgorithmDetectionOutput } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

const defaultJavaCode = `public class FibonacciExample {
    // Method to calculate the nth Fibonacci number
    public int nthFibonacci(int n){
        // Base case: if n is 0 or 1, return n
        if (n <= 1){
            return n;
        }

        // Recursive case: sum of the two preceding Fibonacci numbers
        return nthFibonacci(n - 1) + nthFibonacci(n - 2);
    }

    // Main method to test
    public static void main(String[] args) {
        FibonacciExample ex = new FibonacciExample();
        ex.nthFibonacci(5); // Example call
    }
}`;

export const maxDuration = 300; // 5 minutes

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
