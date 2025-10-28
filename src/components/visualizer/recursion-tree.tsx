"use client";

import React, { useMemo } from 'react';
import ReactFlow, {
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  MarkerType,
  Position,
} from 'reactflow';
import 'reactflow/dist/style.css';
import type { Edge, Node } from 'reactflow';
import type { RecursionTreeNode, RecursionTreeVisualizationData } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const nodeDefaults = {
  sourcePosition: Position.Bottom,
  targetPosition: Position.Top,
  style: {
    borderRadius: '8px',
    background: 'hsl(var(--card))',
    color: 'hsl(var(--card-foreground))',
    border: '1px solid hsl(var(--border))',
    padding: '10px 15px',
    fontSize: '12px',
    width: 180,
    textAlign: 'center',
  },
};

const transformDataToNodesAndEdges = (treeNode: RecursionTreeNode): { nodes: Node[], edges: Edge[] } => {
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  let y = 0;
  const xSpacing = 220;
  
  function traverse(node: RecursionTreeNode, x: number, y: number, parentId?: string) {
    const nodeId = node.id;
    nodes.push({
      id: nodeId,
      data: { label: (
        <div>
          <div className="font-mono font-bold text-accent">{node.call}</div>
          {node.value !== undefined && <div className="mt-1 text-xs">Returns: <span className="font-bold">{String(node.value)}</span></div>}
        </div>
      ) },
      position: { x, y },
      ...nodeDefaults
    });

    if (parentId) {
      edges.push({
        id: `e-${parentId}-${nodeId}`,
        source: parentId,
        target: nodeId,
        type: 'smoothstep',
        markerEnd: { type: MarkerType.ArrowClosed, color: 'hsl(var(--accent))' },
        style: { stroke: 'hsl(var(--accent))' }
      });
    }

    if (node.children && node.children.length > 0) {
      const childX = x - (xSpacing * (node.children.length -1) / 2);
      node.children.forEach((child, index) => {
        traverse(child, childX + (index * xSpacing), y + 100, nodeId);
      });
    }
  }

  traverse(treeNode, 0, y);
  return { nodes, edges };
};


interface RecursionTreeProps {
  data: RecursionTreeVisualizationData;
  explanation?: string;
}

const RecursionTree: React.FC<RecursionTreeProps> = ({ data, explanation }) => {
  const { nodes, edges } = useMemo(() => transformDataToNodesAndEdges(data.tree), [data]);
  
  return (
    <div className="p-4">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline">Recursion Tree</CardTitle>
          <CardDescription>
            Visual representation of the recursive function calls.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div style={{ height: 600 }} className="bg-secondary/30 rounded-md">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              fitView
              proOptions={{ hideAttribution: true }}
            >
              <Controls showInteractive={false} />
              <Background />
            </ReactFlow>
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

export default RecursionTree;
