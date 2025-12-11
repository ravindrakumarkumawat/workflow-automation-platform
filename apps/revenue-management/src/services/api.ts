import { Node, Edge } from 'reactflow'

const STORAGE_KEY = 'workflow:v1'

export async function loadWorkflow(): Promise<{ nodes: Node[]; edges: Edge[] }> {
  return new Promise((res) => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return res({ nodes: [], edges: [] })
    try {
      const parsed = JSON.parse(raw)
      res(parsed)
    } catch (e) {
      res({ nodes: [], edges: [] })
    }
  })
}

export async function saveWorkflow(payload: { nodes: Node[]; edges: Edge[] }) {
  return new Promise<void>((resolve, reject) => {
    // Validation: Trigger nodes cannot have incoming edges
    const { nodes, edges } = payload
    const nodeById = new Map(nodes.map((n) => [n.id, n]))
    for (const e of edges) {
      const target = nodeById.get(e.target)
      if (target && (target.data as any)?.type === 'trigger') {
        return reject(new Error('Validation failed: Trigger nodes cannot have incoming edges'))
      }
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
      resolve()
    } catch (err) {
      reject(err)
    }
  })
}
