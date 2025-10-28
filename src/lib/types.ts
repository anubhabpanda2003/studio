export type AlgorithmDetectionOutput = {
  algorithmDetected?: string | null;
  explanation?: string;
  visualizationData?: string;
};

export type BubbleSortStep = {
  array: number[];
  compare?: [number, number];
  swap: boolean;
  sorted_upto: number;
};

export type BubbleSortVisualizationData = {
  initialArray: number[];
  steps: BubbleSortStep[];
};

export interface RecursionTreeNode {
  id: string;
  call: string;
  value?: number | string;
  children: RecursionTreeNode[];
}

export type RecursionTreeVisualizationData = {
  tree: RecursionTreeNode;
}
