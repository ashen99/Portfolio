"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  Position,
  MarkerType,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
} from "@xyflow/react";
import dagre from "@dagrejs/dagre";
import "@xyflow/react/dist/style.css";

interface ArchNode {
  id: string;
  label: string;
}

interface ArchEdge {
  from: string;
  to: string;
  label?: string;
}

interface ArchitectureProps {
  nodes: ArchNode[];
  edges: ArchEdge[];
  /** "LR" = left-to-right (default), "TB" = top-to-bottom */
  direction?: "LR" | "TB";
  /** Height of the diagram canvas in pixels (default 420) */
  height?: number;
}

const NODE_WIDTH = 180;
const NODE_HEIGHT = 48;

function buildGraph(
  nodes: ArchNode[],
  edges: ArchEdge[],
  direction: "LR" | "TB"
): { rfNodes: Node[]; rfEdges: Edge[] } {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: direction, nodesep: 40, ranksep: 80 });

  nodes.forEach((n) => g.setNode(n.id, { width: NODE_WIDTH, height: NODE_HEIGHT }));
  edges.forEach((e) => g.setEdge(e.from, e.to));

  dagre.layout(g);

  const horizontal = direction === "LR";

  const rfNodes: Node[] = nodes.map((n) => {
    const { x, y } = g.node(n.id);
    return {
      id: n.id,
      data: { label: n.label },
      // dagre returns the node center; React Flow positions from the top-left
      position: { x: x - NODE_WIDTH / 2, y: y - NODE_HEIGHT / 2 },
      sourcePosition: horizontal ? Position.Right : Position.Bottom,
      targetPosition: horizontal ? Position.Left : Position.Top,
      style: {
        width: NODE_WIDTH,
        background: "#101020",
        border: "1px solid rgba(255, 255, 255, 0.12)",
        borderRadius: 12,
        padding: "10px 14px",
        fontSize: 13,
        fontWeight: 600,
        color: "#e2e8f0",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.4)",
      },
    };
  });

  const rfEdges: Edge[] = edges.map((e, i) => ({
    id: `${e.from}-${e.to}-${i}`,
    source: e.from,
    target: e.to,
    label: e.label,
    animated: true,
    markerEnd: { type: MarkerType.ArrowClosed, color: "#a78bfa" },
    style: { stroke: "#a78bfa", strokeWidth: 1.5 },
    labelStyle: { fill: "#94a3b8", fontSize: 11, fontWeight: 500 },
    labelBgStyle: { fill: "#0a0a16" },
    labelBgPadding: [4, 2] as [number, number],
    labelBgBorderRadius: 4,
  }));

  return { rfNodes, rfEdges };
}

export default function Architecture({
  nodes,
  edges,
  direction = "LR",
  height = 420,
}: ArchitectureProps) {
  const { rfNodes, rfEdges } = useMemo(
    () => buildGraph(nodes, edges, direction),
    [nodes, edges, direction]
  );

  const [flowNodes, , onNodesChange] = useNodesState(rfNodes);
  const [flowEdges, , onEdgesChange] = useEdgesState(rfEdges);

  // React Flow needs the DOM to measure/layout, so only render it on the client.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div
      className="my-8 rounded-2xl border border-white/10 bg-ink-900 overflow-hidden"
      style={{ height }}
    >
      {mounted && (
        <ReactFlow
          nodes={flowNodes}
          edges={flowEdges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.2}
          zoomOnScroll={false}
          panOnScroll={false}
          nodesConnectable={false}
          edgesReconnectable={false}
        >
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#2a2a3d" />
          <Controls showInteractive={false} />
        </ReactFlow>
      )}
    </div>
  );
}
