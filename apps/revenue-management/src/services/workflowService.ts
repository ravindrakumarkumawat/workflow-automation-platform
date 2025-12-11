import { getState } from '../store';
import { Workflow } from '../types/workflow';

const API_BASE = 'https://rubik.valyx.com/api/workflow';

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

export async function fetchWorkflow(id: string): Promise<Workflow> {
  try {
    const res = await retry(() => fetch(`${API_BASE}/${encodeURIComponent(id)}`));
    const data = await res.json();
    
    // Validate response structure
    if (!data.nodes || !Array.isArray(data.nodes) || !data.edges || !Array.isArray(data.edges)) {
      throw new Error('Invalid workflow format received from server');
    }
    
    return { id, ...data };
  } catch (error: any) {
    if (error instanceof APIError) {
      throw error;
    }
    throw new Error(error.message || 'Unable to fetch workflow');
  }
}

export async function saveWorkflow(id: string): Promise<Workflow> {
  const { nodes, edges } = getState();
  
  try {
    const payload = { nodes, edges };
    
    const res = await retry(() =>
      fetch(`${API_BASE}/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
    );
    
    const data = await res.json();
    return { id, ...data };
  } catch (error: any) {
    if (error instanceof APIError) {
      throw error;
    }
    throw new Error(error.message || 'Unable to save workflow');
  }
}

export async function deleteWorkflow(id: string): Promise<void> {
  try {
    await retry(() =>
      fetch(`${API_BASE}/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      })
    );
  } catch (error: any) {
    if (error instanceof APIError) {
      throw error;
    }
    throw new Error(error.message || 'Unable to delete workflow');
  }
}

export async function validateWorkflowOnServer(id: string): Promise<{ valid: boolean; errors?: string[] }> {
  try {
    const res = await retry(() =>
      fetch(`${API_BASE}/${encodeURIComponent(id)}/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      })
    );
    
    return await res.json();
  } catch (error: any) {
    // Validation endpoint might not exist, return client-side validation result
    return { valid: false, errors: ['Server-side validation unavailable'] };
  }
}
