import axios from 'axios';

const API_BASE = 'https://rubik.valyx.com';

export interface NodeTypeSchemaField {
  type: string;
  required?: boolean;
  default?: any;
  enum?: string[];
  min?: number;
  max?: number;
  pattern?: string;
  description?: string;
}

export interface NodeTemplateDTO {
  type: 'trigger' | 'controller' | 'activity';
  name: string; // unique identifier e.g. email_trigger
  label: string;
  description?: string;
  icon?: string;
  defaults?: Record<string, any>;
  schema?: Record<string, NodeTypeSchemaField>;
}

export interface NodeListGroup {
  count: number;
  items: string[];
}

export interface NodeListResponse {
  activities: NodeListGroup;
  controllers: NodeListGroup;
  triggers: NodeListGroup;
  total_count: number;
}

export interface NodeDetailsDTO extends NodeTemplateDTO {}

export async function fetchNodeTypes(): Promise<NodeListResponse> {
  const url = `${API_BASE}/nodes`;
  const res = await axios.get<NodeListResponse>(url, { timeout: 10000 });
  return res.data;
}

export async function fetchNodeSchema(nodeName: string): Promise<NodeDetailsDTO> {
  const url = `${API_BASE}/nodes/${encodeURIComponent(nodeName)}`;
  const res = await axios.get<NodeDetailsDTO>(url, { timeout: 10000 });
  return res.data;
}
