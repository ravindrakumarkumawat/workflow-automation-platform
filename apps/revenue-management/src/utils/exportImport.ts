import { Workflow } from '../types/workflow';

export const exportWorkflow = (workflow: Workflow): void => {
  const dataStr = JSON.stringify(workflow, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `workflow-${workflow.id}-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const importWorkflow = (file: File): Promise<Workflow> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const workflow = JSON.parse(content) as Workflow;
        
        // Validate imported workflow structure
        if (!workflow.nodes || !workflow.edges) {
          throw new Error('Invalid workflow format: missing nodes or edges');
        }
        
        resolve(workflow);
      } catch (error) {
        reject(new Error(`Failed to import workflow: ${error instanceof Error ? error.message : 'Unknown error'}`));
      }
    };
    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };
    reader.readAsText(file);
  });
};

export const exportAsYAML = (workflow: Workflow): void => {
  let yaml = `id: ${workflow.id}\n`;
  yaml += `createdAt: ${workflow.createdAt || new Date().toISOString()}\n\n`;
  
  yaml += `nodes:\n`;
  workflow.nodes.forEach(node => {
    yaml += `  - id: ${node.id}\n`;
    yaml += `    type: ${node.data?.type}\n`;
    yaml += `    label: ${node.data?.label}\n`;
    yaml += `    position:\n`;
    yaml += `      x: ${node.position.x}\n`;
    yaml += `      y: ${node.position.y}\n`;
    if (node.data?.params && Object.keys(node.data.params).length > 0) {
      yaml += `    params:\n`;
      Object.entries(node.data.params).forEach(([key, value]) => {
        yaml += `      ${key}: ${value}\n`;
      });
    }
  });

  yaml += `\nedges:\n`;
  workflow.edges.forEach(edge => {
    yaml += `  - id: ${edge.id}\n`;
    yaml += `    source: ${edge.source}\n`;
    yaml += `    target: ${edge.target}\n`;
  });

  const dataBlob = new Blob([yaml], { type: 'application/x-yaml' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `workflow-${workflow.id}-${new Date().toISOString().split('T')[0]}.yaml`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
