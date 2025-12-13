import React, { useCallback, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  useReactFlow,
  Node,
  Edge,
  Connection,
  NodeTypes,
  OnConnect,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType
} from '@xyflow/react';

import { useStore } from '../store';
import { nanoid } from 'nanoid';

import { Swimlanes } from './Swimlanes';
import { TriggerNode } from "./nodes/TriggerNode";
import { ControllerNode } from "./nodes/ControllerNode";
import { ActivityNode } from "./nodes/ActivityNode";

import { getEdgeColor } from "../utils/getEdgeColor";
import { useAnimatedLayout } from "../hooks/useAnimatedLayout";
import toast from 'react-hot-toast';

function CanvasContent() {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);
  const updateNodes = useStore((s) => s.updateNodes);
  const updateEdges = useStore((s) => s.updateEdges);
  const setSelectedNode = useStore((s) => s.setSelectedNode);

  const reactFlowInstance = useReactFlow();
  
  useAnimatedLayout(nodes);

  const nodeTypes = useMemo<NodeTypes>(() => ({
    trigger: TriggerNode,
    controller: ControllerNode,
    activity: ActivityNode
  }), []);

  const onConnect: OnConnect = (connection: Connection) => {
    const targetNode = nodes.find(n => n.id === connection.target);

    if (targetNode?.data?.type === "trigger") {
      alert("Trigger cannot have incoming edges");
      return;
    }

    const newEdge: Edge = {
      ...connection,
      id: nanoid()
    };

    updateEdges(prev => [...prev, newEdge]);
  };

  const onDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault();

    const type = event.dataTransfer.getData("application/reactflow");
    const templateRaw = event.dataTransfer.getData("application/node-template");

    if (!type) return;

    const position = reactFlowInstance.screenToFlowPosition({
      x: event.clientX,
      y: event.clientY
    });

    let template = null;
    try { template = JSON.parse(templateRaw); } catch {}

    const nodeType = template?.type || type;

    if (nodeType === "trigger" && nodes.some(n => n.data?.type === "trigger")) {
      toast.error("Only one trigger allowed", { position: 'top-center' });
      return;
    }

    const newNode: Node = {
      id: nanoid(),
      type: nodeType,
      position,
      data: {
        label: template?.label || `${nodeType} node`,
        type: nodeType,
        params: template?.params || {},
        templateName: template?.name,
        schema: template?.schema
      }
    };

    updateNodes(prev => [...prev, newNode]);
  }, [nodes, updateNodes, reactFlowInstance]);

  const coloredEdges: Edge[] = edges.map(e => {
    const src = nodes.find(n => n.id === e.source);
    const tgt = nodes.find(n => n.id === e.target);

    const color = getEdgeColor(src, tgt);

    return {
      ...e,
      style: { stroke: color, strokeWidth: 2 },
      markerEnd: { type: "arrow" as MarkerType, color }
    };
  });

  return (
    <div className="w-full h-full" tabIndex={0}>
      <ReactFlow
        nodes={nodes}
        edges={coloredEdges}
        nodeTypes={nodeTypes}
        onConnect={onConnect}
        onNodeClick={(_, node) => setSelectedNode(node)}
        onNodesChange={(changes) => updateNodes(applyNodeChanges(changes, nodes))}
        onEdgesChange={(changes) => updateEdges(applyEdgeChanges(changes, edges))}
        onDrop={onDrop}
        onDragOver={(e) => {
          e.preventDefault();
          e.dataTransfer.dropEffect = "move";
        }}
        fitView
      >
        <Swimlanes />
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}

export function Canvas() {
  return <CanvasContent />;
}
