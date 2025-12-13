import { useEffect, useState } from 'react';
import { fetchNodeTypes, NodeListResponse } from '../api/nodes';

export function useNodeTypes() {
  const [nodeTypes, setNodeTypes] = useState<NodeListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    fetchNodeTypes()
      .then((data) => {
        console.log("Fetched node types:", data);
        if (mounted) setNodeTypes(data);
      })
      .catch((err) => {
        if (mounted) setError(err?.message || 'Failed to load node types');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return { nodeTypes, loading, error };
}
