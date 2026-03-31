import { Node, Edge } from "@xyflow/react";

export interface NodeData extends Record<string, unknown> {
  label: string;
  rules: number[][];
  name?: string;
}

export type AppNode = Node<NodeData>;
export type AppEdge = Edge;