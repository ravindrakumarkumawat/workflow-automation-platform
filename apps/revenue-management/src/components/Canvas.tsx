import React, { useCallback, useMemo, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  useReactFlow,
  useNodesState,
  useEdgesState,
  addEdge,
  Node,
  Edge,
  Connection,
  ReactFlowInstance,
  NodeTypes,
  OnConnect,
  OnNodesChange,
  OnEdgesChange,
  applyNodeChanges,
  applyEdgeChanges
} from '@xyflow/react';
import { useStore } from '../store';
import { nanoid } from 'nanoid';
import { WorkflowNode } from './WorkflowNode';

function CanvasInner() {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);
  const setInitialData = useStore((s) => s.setInitialData);
  const setSelectedNode = useStore((s) => s.setSelectedNode);
  const selectedNode = useStore((s) => s.selectedNode);
  const reactFlowInstance = useReactFlow();

  const nodeTypes = useMemo<NodeTypes>(
    () => ({
      default: WorkflowNode as any
    }),
    []
  );

  const onConnect: OnConnect = (connection: Connection) => {
    const targetNode = nodes.find(n => n.id === connection.target);
    if (targetNode?.data?.type === 'trigger') {
      alert('Trigger nodes cannot have incoming edges');
      return;
    }
    
    const newEdge = { ...connection, id: `${connection.source}-${connection.target}` } as Edge;
    setInitialData(nodes, [...edges, newEdge]);
  };

  const onDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();

    const type = event.dataTransfer.getData('application/reactflow');
    
    if (!type) {
      return;
    }

    // Get the bounds of the ReactFlow container
    const bounds = (event.currentTarget as HTMLElement).getBoundingClientRect();

    // Screen coordinates relative to the flow container
    const clientPos = {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    };

    // Prefer using the ReactFlow instance's `project` to convert screen coords
    // to flow coordinates (handles zoom & pan). Fallback to clientPos.
    let position = clientPos as { x: number; y: number };
    try {
      const rf = reactFlowInstance as any;
      if (rf && typeof rf.project === 'function') {
        position = rf.project(clientPos);
      }
    } catch (err) {
      // ignore and use clientPos
    }

    const id = nanoid();
    
    if (type === 'trigger' && nodes.some((n) => n.data?.type === 'trigger')) {
      alert('Only one trigger node allowed');
      return;
    }

    const newNode: Node = {
      id,
      position,
      data: { label: `${type} node`, type },
      type: 'default',
    };
    
    setInitialData([...nodes, newNode], edges);
  }, [nodes, edges, setInitialData]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onNodesChange: OnNodesChange = useCallback(
    (changes) => {
      const updatedNodes = applyNodeChanges(changes, nodes);
      setInitialData(updatedNodes, edges);
    },
    [nodes, edges, setInitialData]
  );

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => {
      const updatedEdges = applyEdgeChanges(changes, edges);
      setInitialData(nodes, updatedEdges);
    },
    [nodes, edges, setInitialData]
  );

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    if ((e.key === 'Delete' || e.key === 'Backspace') && selectedNode) {
      const updatedNodes = nodes.filter(n => n.id !== selectedNode.id);
      const updatedEdges = edges.filter(
        edge => edge.source !== selectedNode.id && edge.target !== selectedNode.id
      );
      setInitialData(updatedNodes, updatedEdges);
      setSelectedNode(null);
    }
  }, [selectedNode, nodes, edges, setInitialData, setSelectedNode]);

  return (
    <div className="w-full h-full" onKeyDown={handleKeyDown} tabIndex={0}>
      <ReactFlow
        nodes={nodes.map(n => ({
          ...n,
          selected: selectedNode?.id === n.id
        }))}
        edges={edges}
        onConnect={onConnect}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={(_, node) => setSelectedNode(node)}
        nodeTypes={nodeTypes}
        onDrop={onDrop}
        onDragOver={onDragOver}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}

export function Canvas() {
  return <CanvasInner />;
}