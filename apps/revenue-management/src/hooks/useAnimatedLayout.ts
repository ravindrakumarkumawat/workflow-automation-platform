import { useEffect } from "react";
import { useReactFlow } from "@xyflow/react";

export function useAnimatedLayout(nodes: any[]) {
  const { fitView, setNodes, getNodes } = useReactFlow();

  useEffect(() => {
    if (!nodes || nodes.length === 0) return;

    const currentNodes = getNodes();

    if (currentNodes.length === 0 && nodes.length > 0) {
      setNodes(nodes);
    } else {
      setNodes((prev) =>
        prev.map((node) => {
          const updated = nodes.find((n) => n.id === node.id);

          if (!updated) return node;

          return {
            ...node,
            position: updated.position,
            style: {
              ...node.style,
              transition: "all 300ms cubic-bezier(0.16, 1, 0.3, 1)",
            },
          };
        })
      );
    }

    const timer = setTimeout(() => {
      fitView({ padding: 80, duration: 400 });
    }, 100);

    return () => clearTimeout(timer);
  }, [nodes, setNodes, fitView, getNodes]);
}
