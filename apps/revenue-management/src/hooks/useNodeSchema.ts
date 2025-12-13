import { useEffect, useState } from 'react';
import { fetchNodeSchema, NodeDetailsDTO } from '../api/nodes';

const schemaCache = new Map<string, NodeDetailsDTO>();

export function useNodeSchema(nodeName: string | null) {
  const [schema, setSchema] = useState<NodeDetailsDTO | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!nodeName) {
      setSchema(null);
      setLoading(false);
      setError(null);
      return;
    }

    if (schemaCache.has(nodeName)) {
      setSchema(schemaCache.get(nodeName) || null);
      setLoading(false);
      setError(null);
      return;
    }

    let mounted = true;
    setLoading(true);
    fetchNodeSchema(nodeName)
      .then((data) => {
        if (!mounted) return;
        schemaCache.set(nodeName, data);
        setSchema(data);
      })
      .catch((err: any) => {
        if (!mounted) return;
        setError(err?.message || 'Failed to load node schema');
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [nodeName]);

  return { schema, loading, error };
}
