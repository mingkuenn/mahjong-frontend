"use client";

import React, { useCallback, useRef, useState } from "react";
import { BlockSidebar } from "@/components/flow/block-sidebar";

import {
  Background,
  ReactFlow,
  useNodesState,
  useEdgesState,
  Controls,
  reconnectEdge,
  addEdge,
  Edge,
  Node,
  OnConnect,
  OnReconnect,
  OnNodesChange,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";
import { useSidebar } from "@/components/ui/sidebar";

interface GraphData {
  nodes: Node[];
  edges: Edge[];
}

interface GraphNode extends Node {
  name: string;
  rules: number[][];
}

// Default values
const initialNodes: Node[] = [
  {
    id: "1",
    type: "input",
    data: { label: "Node A" },
    position: { x: 250, y: 0 },
    rules: [[1, 2, 3]],
  },
  {
    id: "2",
    data: { label: "Node B" },
    position: { x: 100, y: 200 },
    rules: [[1, 1, 1]],
  },
  {
    id: "3",
    data: { label: "Node C" },
    position: { x: 350, y: 200 },
    rules: [[2, 3, 4]],
  },
];

const initialEdges: Edge[] = [
  { id: "e1-2", source: "1", target: "2", label: "reconnectable edge" },
];

const CanvasPage = () => {
  const edgeReconnectSuccessful = useRef(true);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);

  const {
    state,
    open,
    setOpen,
    openMobile,
    setOpenMobile,
    isMobile,
    toggleSidebar,
  } = useSidebar();

  const onConnect: OnConnect = useCallback(
    (params) => setEdges((els) => addEdge(params, els)),
    [],
  );

  const onReconnectStart = useCallback(() => {
    edgeReconnectSuccessful.current = false;
  }, []);

  const onReconnect: OnReconnect = useCallback(
    (oldEdge: Edge, newConnection) => {
      edgeReconnectSuccessful.current = true;
      setEdges((els) => reconnectEdge(oldEdge, newConnection, els));
    },
    [],
  );

  const onReconnectEnd = useCallback((_, edge) => {
    if (!edgeReconnectSuccessful.current) {
      setEdges((eds) => eds.filter((e) => e.id !== edge.id));
    }

    edgeReconnectSuccessful.current = true;
  }, []);

  const onNodeClick = useCallback((_, node) => {
    setSelectedNode(node);
    setOpen(true);
  }, []);

  const onPaneClick = useCallback((_) => {
    setSelectedNode(null);
    setOpen(false);
  }, []);

  return (
    <div style={{ width: "100vw", height: "100vh" }} className="flex flex-row">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        snapToGrid
        onReconnect={onReconnect}
        onReconnectStart={onReconnectStart}
        onReconnectEnd={onReconnectEnd}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        fitView
        attributionPosition="top-right"
      >
        <BlockSidebar selected_node={selectedNode} />
        <Controls />
        <Background />
      </ReactFlow>
    </div>
  );
};

export default CanvasPage;
