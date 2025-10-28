"use client";

import * as React from 'react';
import { useState, useEffect, useMemo } from 'react';
import type { BubbleSortVisualizationData } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Play, Pause, RotateCcw, FastForward, SlidersHorizontal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface BubbleSortAnimationProps {
  data: BubbleSortVisualizationData;
  explanation?: string;
}

const BubbleSortAnimation: React.FC<BubbleSortAnimationProps> = ({ data, explanation }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(500);

  const maxValue = useMemo(() => Math.max(...data.initialArray), [data.initialArray]);
  const currentStep = data.steps[stepIndex];

  useEffect(() => {
    if (isPlaying && stepIndex < data.steps.length - 1) {
      const timer = setTimeout(() => {
        setStepIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timer);
    }
  }, [isPlaying, stepIndex, data.steps.length, speed]);
  
  const getBarColor = (index: number) => {
    if (!currentStep) return 'bg-primary/70';
    if (stepIndex === data.steps.length - 1) {
       return 'bg-green-500';
    }
    if (currentStep.sorted_upto > 0 && index >= currentStep.sorted_upto) {
      return 'bg-green-500';
    }
    if (currentStep.compare && currentStep.compare.includes(index)) {
      return 'bg-accent';
    }
    return 'bg-primary/70';
  }

  return (
    <div className="p-4">
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center justify-between">
          Bubble Sort Visualization
          <Badge variant="secondary">Step {stepIndex + 1} / {data.steps.length}</Badge>
        </CardTitle>
        <CardDescription>
          Visual representation of the Bubble Sort algorithm execution.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative w-full h-64 flex items-end justify-center gap-1 bg-secondary/30 rounded-md p-2 mb-4">
          {currentStep && currentStep.array && currentStep.array.map((value, index) => (
            <div
              key={index}
              className={`flex-1 rounded-t-sm transition-all duration-300 ${getBarColor(index)}`}
              style={{ height: `${(value / maxValue) * 95 + 5}%` }}
              title={`Value: ${value}`}
            >
              {currentStep.array.length < 20 && 
                <span className="text-xs text-primary-foreground relative top-1 left-1/2 -translate-x-1/2">
                    {value}
                </span>
              }
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Button size="icon" variant="ghost" onClick={() => setIsPlaying(!isPlaying)}>
              {isPlaying ? <Pause /> : <Play />}
            </Button>
            <Button size="icon" variant="ghost" onClick={() => { setStepIndex(0); setIsPlaying(true); }}>
              <RotateCcw />
            </Button>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-1/2">
            <SlidersHorizontal className="text-muted-foreground"/>
            <Slider
              min={50}
              max={1000}
              step={50}
              value={[1050 - speed]}
              onValueChange={(val) => setSpeed(1050 - val[0])}
            />
            <FastForward className="text-muted-foreground"/>
          </div>
        </div>
      </CardContent>
    </Card>
      {explanation && (
        <Accordion type="single" collapsible className="w-full mt-4">
            <AccordionItem value="item-1">
                <AccordionTrigger>Algorithm Explanation</AccordionTrigger>
                <AccordionContent>
                    <div className="p-4 bg-secondary/30 rounded-md">
                        <p className="text-sm text-secondary-foreground">{explanation}</p>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
      )}
    </div>
  );
};

export default BubbleSortAnimation;
