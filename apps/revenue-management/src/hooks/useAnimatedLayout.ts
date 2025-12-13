import { useEffect } from "react";
import { useReactFlow } from "@xyflow/react";

export function useAnimatedLayout(nodes: any[]) {
  const { fitView, setNodes } = useReactFlow();

  useEffect(() => {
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

    const timer = setTimeout(() => {
      fitView({ padding: 80, duration: 400 });
    }, 50);

    return () => clearTimeout(timer);
  }, [nodes, setNodes, fitView]);
}
