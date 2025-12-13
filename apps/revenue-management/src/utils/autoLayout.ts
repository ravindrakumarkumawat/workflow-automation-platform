import dagre from "dagre";
import { Node, Edge } from "@xyflow/react";

const NODE_WIDTH = 240;
const NODE_HEIGHT = 90;

export function applyAutoLayout(nodes: Node[], edges: Edge[]) {
  const g = new dagre.graphlib.Graph();

  g.setGraph({
    rankdir: "TB", // vertical flow
    nodesep: 80,   // gap between nodes
    ranksep: 140   // gap between rows
  });

  g.setDefaultEdgeLabel(() => ({}));

  nodes.forEach((node) => {
    g.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
  });

  edges.forEach((edge) => {
    g.setEdge(edge.source, edge.target);
  });

  dagre.layout(g);

  const positionedNodes = nodes.map((node) => {
    const pos = g.node(node.id);

    return {
      ...node,
      position: {
        x: pos.x - NODE_WIDTH / 2,
        y: pos.y - NODE_HEIGHT / 2,
      },
    };
  });

  return {
    nodes: positionedNodes,
    edges,
  };
}
