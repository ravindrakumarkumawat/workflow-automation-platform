export function getEdgeColor(sourceNode: any, targetNode: any) {
  if (!sourceNode || !targetNode) return "#999";

  const type = sourceNode.type;

  switch (type) {
    case "trigger":
      return "#3b82f6";
    case "controller":
      return "#a855f7";
    case "activity":
      return "#14b8a6";
    default:
      return "#94a3b8";
  }
}
