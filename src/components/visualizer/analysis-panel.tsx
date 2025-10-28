"use client";

import * as React from 'react';
import type { AlgorithmDetectionOutput, BubbleSortVisualizationData, RecursionTreeVisualizationData } from '@/lib/types';
import WelcomeSplash from './welcome-splash';
import BubbleSortAnimation from './bubble-sort-animation';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertTriangle, Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import RecursionTree from './recursion-tree';

interface AnalysisPanelProps {
  analysisResult: AlgorithmDetectionOutput | null;
  isLoading: boolean;
  error: string | null;
}

const AnalysisPanel: React.FC<AnalysisPanelProps> = ({ analysisResult, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="p-6 space-y-4">
          <Card>
              <CardHeader>
                  <CardTitle>
                      <Skeleton className="h-8 w-1/3" />
                  </CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="space-y-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /></div>
                  <Skeleton className="h-48 w-full mt-4" />
                  <div className="flex justify-between mt-4">
                      <Skeleton className="h-10 w-24" />
                      <Skeleton className="h-10 w-1/2" />
                      <Skeleton className="h-10 w-24" />
                  </div>
              </CardContent>
          </Card>
      </div>
      );
    }

    if (error) {
      return (
        <div className="p-6">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </div>
      );
    }
    
    if (analysisResult) {
      if (!analysisResult.visualizationData) {
        const message = analysisResult.algorithmDetected
            ? `${analysisResult.algorithmDetected} was detected, but the AI could not generate visualization steps. This might happen with complex or incomplete code.`
            : 'Analysis complete. No supported algorithm detected for visualization.';
        return (
          <div className="p-6">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>Analysis Incomplete</AlertTitle>
              <AlertDescription>
                {analysisResult.explanation || message}
              </AlertDescription>
            </Alert>
          </div>
        );
      }
      
      try {
        switch (analysisResult.algorithmDetected) {
          case 'Bubble Sort':
            const bubbleSortData = JSON.parse(analysisResult.visualizationData) as BubbleSortVisualizationData;
            if (!bubbleSortData.steps || bubbleSortData.steps.length === 0) throw new Error("Missing steps for Bubble Sort");
            return <BubbleSortAnimation data={bubbleSortData} explanation={analysisResult.explanation} />;

          case 'Factorial':
          case 'Fibonacci':
            const recursionData = JSON.parse(analysisResult.visualizationData) as RecursionTreeVisualizationData;
            if (!recursionData.tree) throw new Error("Missing tree for Factorial/Fibonacci");
            return <RecursionTree data={recursionData} explanation={analysisResult.explanation} />;
          
          default:
             return <WelcomeSplash message="Analysis complete. No supported algorithm detected for visualization." />;
        }
      } catch (e) {
          return (
             <div className="p-6">
                <Alert variant="destructive">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Visualization Error</AlertTitle>
                  <AlertDescription>Failed to parse visualization data from the AI model.</AlertDescription>
                </Alert>
            </div>
          );
      }
    }

    return <WelcomeSplash />;
  };

  return <div className="h-full w-full">{renderContent()}</div>;
};

export default AnalysisPanel;
