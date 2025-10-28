"use client";

import * as React from 'react';
import type { AlgorithmDetectionOutput, BubbleSortVisualizationData } from '@/lib/types';
import WelcomeSplash from './welcome-splash';
import BubbleSortAnimation from './bubble-sort-animation';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertTriangle, Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AnalysisPanelProps {
  analysisResult: AlgorithmDetectionOutput | null;
  isLoading: boolean;
  error: string | null;
}

const AnalysisPanel: React.FC<AnalysisPanelProps> = ({ analysisResult, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading && !analysisResult) {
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
        if (!analysisResult.visualizationData) {
            return (
                <div className="p-6 space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>{analysisResult.algorithmDetected}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p>{analysisResult.explanation}</p>
                            <Skeleton className="h-48 w-full mt-4" />
                        </CardContent>
                    </Card>
                </div>
            )
        }
        try {
          const vizData = JSON.parse(analysisResult.visualizationData || '{}') as BubbleSortVisualizationData;
          if (!vizData.steps || vizData.steps.length === 0) {
            return (
              <div className="p-6">
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertTitle>Analysis Incomplete</AlertTitle>
                  <AlertDescription>
                    {analysisResult.explanation || 'Bubble Sort was detected, but the AI could not generate visualization steps. This might happen with complex or incomplete code.'}
                  </AlertDescription>
                </Alert>
              </div>
            );
          }
          return <BubbleSortAnimation data={vizData} explanation={analysisResult.explanation} />;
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
      } else if (analysisResult.algorithmDetected === null) {
        return <WelcomeSplash message="Analysis complete. No supported algorithm detected for visualization." />;
      } else if (isLoading && analysisResult) {
        return (
             <div className="p-6 space-y-4">
                <Card>
                    <CardHeader>
                        <CardTitle>
                            {analysisResult.algorithmDetected ? analysisResult.algorithmDetected : <Skeleton className="h-8 w-1/3" />}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {analysisResult.explanation ? <p>{analysisResult.explanation}</p> : <div className="space-y-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /></div>}
                        <Skeleton className="h-48 w-full mt-4" />
                    </CardContent>
                </Card>
            </div>
        )
      }
    }

    return <WelcomeSplash />;
  };

  return <div className="h-full w-full">{renderContent()}</div>;
};

export default AnalysisPanel;
