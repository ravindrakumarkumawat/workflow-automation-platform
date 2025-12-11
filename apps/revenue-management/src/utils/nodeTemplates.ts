import { NodeTemplate } from '../types/workflow';

export const NODE_TEMPLATES: Record<string, NodeTemplate[]> = {
  trigger: [
    {
      id: 'webhook-trigger',
      name: 'Webhook',
      type: 'trigger',
      icon: '🪝',
      defaultLabel: 'Webhook Trigger',
      description: 'Start workflow when a webhook is received',
      defaultParams: {
        url: '',
        method: 'POST',
        headers: '{}'
      },
      color: '#10b981',
      documentation: 'Configure the webhook URL and expected request format'
    },
    {
      id: 'schedule-trigger',
      name: 'Schedule',
      type: 'trigger',
      icon: '⏰',
      defaultLabel: 'Schedule Trigger',
      description: 'Start workflow on a schedule',
      defaultParams: {
        cron: '0 0 * * *',
        timezone: 'UTC'
      },
      color: '#10b981',
      documentation: 'Set up CRON expression for recurring execution'
    },
    {
      id: 'manual-trigger',
      name: 'Manual',
      type: 'trigger',
      icon: '👆',
      defaultLabel: 'Manual Trigger',
      description: 'Start workflow manually',
      defaultParams: {},
      color: '#10b981',
      documentation: 'Workflow starts when manually triggered'
    },
    {
      id: 'email-trigger',
      name: 'Email',
      type: 'trigger',
      icon: '📧',
      defaultLabel: 'Email Trigger',
      description: 'Start workflow when email is received',
      defaultParams: {
        mailbox: '',
        filters: '{}'
      },
      color: '#10b981',
      documentation: 'Configure mailbox and email filters'
    }
  ],
  controller: [
    {
      id: 'if-condition',
      name: 'If Condition',
      type: 'controller',
      icon: '❓',
      defaultLabel: 'If Condition',
      description: 'Route based on condition evaluation',
      defaultParams: {
        expression: '',
        truePath: 'then',
        falsePath: 'else'
      },
      color: '#3b82f6',
      documentation: 'Set condition expression for branching'
    },
    {
      id: 'switch',
      name: 'Switch',
      type: 'controller',
      icon: '🔀',
      defaultLabel: 'Switch Statement',
      description: 'Route based on multiple conditions',
      defaultParams: {
        variable: '',
        cases: '[]'
      },
      color: '#3b82f6',
      documentation: 'Define cases for multi-way branching'
    },
    {
      id: 'loop',
      name: 'Loop',
      type: 'controller',
      icon: '🔄',
      defaultLabel: 'Loop Controller',
      description: 'Iterate over items',
      defaultParams: {
        items: '',
        maxIterations: '100'
      },
      color: '#3b82f6',
      documentation: 'Configure items to iterate over'
    }
  ],
  activity: [
    {
      id: 'ai-agent',
      name: 'AI Agent',
      type: 'activity',
      icon: '🤖',
      defaultLabel: 'AI Agent',
      description: 'Execute AI model inference',
      defaultParams: {
        model: 'gpt-4',
        prompt: '',
        temperature: '0.7',
        maxTokens: '2000'
      },
      color: '#8b5cf6',
      documentation: 'Configure AI model and parameters'
    },
    {
      id: 'slack-notification',
      name: 'Slack Notification',
      type: 'activity',
      icon: '💬',
      defaultLabel: 'Slack Notification',
      description: 'Send message to Slack',
      defaultParams: {
        webhookUrl: '',
        channel: '#general',
        message: ''
      },
      color: '#8b5cf6',
      documentation: 'Set webhook URL and message content'
    },
    {
      id: 'dataframe-parser',
      name: 'DataFrame Parser',
      type: 'activity',
      icon: '📊',
      defaultLabel: 'DataFrame Parser',
      description: 'Parse and transform data',
      defaultParams: {
        format: 'json',
        schema: '{}'
      },
      color: '#8b5cf6',
      documentation: 'Define data format and schema'
    },
    {
      id: 'http-request',
      name: 'HTTP Request',
      type: 'activity',
      icon: '🌐',
      defaultLabel: 'HTTP Request',
      description: 'Make an HTTP request',
      defaultParams: {
        url: '',
        method: 'GET',
        headers: '{}',
        body: ''
      },
      color: '#8b5cf6',
      documentation: 'Configure endpoint, method, and headers'
    },
    {
      id: 'database-query',
      name: 'Database Query',
      type: 'activity',
      icon: '🗄️',
      defaultLabel: 'Database Query',
      description: 'Execute database query',
      defaultParams: {
        connection: '',
        query: '',
        timeout: '30'
      },
      color: '#8b5cf6',
      documentation: 'Set database connection and query'
    },
    {
      id: 'javascript-execution',
      name: 'JavaScript',
      type: 'activity',
      icon: '⚡',
      defaultLabel: 'JavaScript Execution',
      description: 'Execute custom JavaScript code',
      defaultParams: {
        code: ''
      },
      color: '#8b5cf6',
      documentation: 'Write custom JavaScript code'
    },
    {
      id: 'wait',
      name: 'Wait',
      type: 'activity',
      icon: '⏳',
      defaultLabel: 'Wait',
      description: 'Wait for specified duration',
      defaultParams: {
        duration: '5',
        unit: 'seconds'
      },
      color: '#8b5cf6',
      documentation: 'Set wait duration'
    }
  ]
};

export const getNodeTemplate = (templateId: string): NodeTemplate | undefined => {
  for (const templates of Object.values(NODE_TEMPLATES)) {
    const template = templates.find(t => t.id === templateId);
    if (template) return template;
  }
  return undefined;
};

export const getNodeTemplatesByType = (type: 'trigger' | 'controller' | 'activity'): NodeTemplate[] => {
  return NODE_TEMPLATES[type] || [];
};
