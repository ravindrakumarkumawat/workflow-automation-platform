import { getState } from '../store';

const API_BASE = 'https://rubik.valyx.com/workflow';

class APIError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
    this.name = 'APIError';
  }
}

const retry = async (
  fn: () => Promise<Response>,
  retries = 2,
  delay = 1000
): Promise<Response> => {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    const res = await fn();
    clearTimeout(timeout);
    
    if (!res.ok) {
      if (res.status === 404) {
        throw new APIError(404, 'Workflow not found');
      } else if (res.status === 400) {
        const errorData = await res.json().catch(() => ({}));
        throw new APIError(400, errorData.message || 'Invalid workflow data');
      } else if (res.status === 500) {
        throw new APIError(500, 'Server error - please try again later');
      }
      throw new APIError(res.status, `Request failed with status ${res.status}`);
    }
    return res;
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }
    
    if (error instanceof TypeError && error.message.includes('abort')) {
      throw new Error('Request timeout - please check your connection');
    }
    
    if (retries > 0) {
      await new Promise(resolve => setTimeout(resolve, delay));
      return retry(fn, retries - 1, delay * 2);
    }
    
    throw error;
  }
};

export async function fetchWorkflow(id: string) {
  try {
    const res = await retry(() =>
      fetch(`${API_BASE}s/${encodeURIComponent(id)}`)
    );
    const data = await res.json();

    if (!data.definition) {
      throw new Error("Invalid workflow response: missing definition");
    }

    return data;
  } catch (error: any) {
    throw new Error(error.message || "Unable to fetch workflow");
  }
}

export async function saveWorkflow(id: string): Promise<any> {
  const { nodes, edges } = getState();

  try {
    const apiNodes = nodes.map((node) => ({
      nodeId: node.id,
      nodeType: node.type,
      nodeName: node.data?.label || "",
      params: node.data?.params || {}
    }));

    const apiEdges = edges.map((edge, idx) => ({
      edgeId: edge.id.split('**')[0] || `edge_${idx}`,
      sourceNodeId: edge.source,
      targetNodeId: edge.target
    }));

    const payload = {
      workflowName: id, 
      nodes: apiNodes,
      edges: apiEdges,
    };

    const res = await retry(() =>
      fetch(`${API_BASE}/update/${encodeURIComponent(id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
    );

    return await res.json();

  } catch (error: any) {
    throw new Error(error.message || "Unable to save workflow");
  }
}
