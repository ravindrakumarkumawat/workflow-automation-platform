import { useEffect, useState } from 'react';
import { useStore } from '../store';
import { fetchWorkflow } from '../services/workflowService';
import toast from 'react-hot-toast';

export function useWorkflowLoader(workflowId: string) {
  const [loading, setLoading] = useState(false);
  const loadWorkflowFromApi = useStore((s) => s.loadWorkflowFromApi);

  useEffect(() => {
    if (typeof window !== 'undefined' && workflowId) {
      try {
        localStorage.setItem('workflow_id', workflowId);
      } catch (e) {}
    }

    const load = async (id: string) => {
      setLoading(true);
      try {
        const apiResponse = await fetchWorkflow(id);
        loadWorkflowFromApi(apiResponse);
        toast.success('Workflow loaded');
      } catch (error: any) {
        toast.error(error.message || 'Failed to load workflow', { position: 'top-center' });
      } finally {
        setLoading(false);
      }
    };

    if (workflowId) {
      load(workflowId);
    }
  }, [workflowId, loadWorkflowFromApi]);

  return { loading };
}
