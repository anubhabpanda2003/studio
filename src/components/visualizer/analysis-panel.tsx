"use client";

import * as React from 'react';
import type { AlgorithmDetectionOutput, BubbleSortVisualizationData } from '@/lib/types';
import WelcomeSplash from './welcome-splash';
import BubbleSortAnimation from './bubble-sort-animation';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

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
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-48 w-full" />
          <div className="flex justify-between">
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-1/2" />
            <Skeleton className="h-10 w-24" />
          </div>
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
      if (analysisResult.algorithmDetected === 'Bubble Sort') {
        try {
          const vizData = JSON.parse(analysisResult.visualizationData || '{}') as BubbleSortVisualizationData;
          if (!vizData.steps || vizData.steps.length === 0) {
            return (
              <div className="p-6">
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Analysis Incomplete</AlertTitle>
                  <AlertDescription>
                    Bubble Sort was detected, but the AI could not generate visualization steps. This might happen with complex or incomplete code.
                  </AlertDescription>
                </Alert>
              </div>
            );
          }
          return <BubbleSortAnimation data={vizData} />;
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
      } else {
        return <WelcomeSplash message="Analysis complete. No supported algorithm detected for visualization." />;
      }
    }

    return <WelcomeSplash />;
  };

  return <div className="h-full w-full">{renderContent()}</div>;
};

export default AnalysisPanel;
