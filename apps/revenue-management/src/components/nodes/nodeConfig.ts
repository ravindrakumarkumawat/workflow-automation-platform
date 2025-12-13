export type NodeType = 'trigger' | 'controller' | 'activity';

export interface NodeConfig {
  label: string;
  icon: string;
  bgGradient: string;
  borderColor: string;
  textColor: string;
  handles: {
    top: boolean;
    right: boolean;
    bottom: boolean;
    left: boolean;
  };
}

export const NODE_CONFIG: Record<NodeType, NodeConfig> = {
  trigger: {
    label: 'Trigger',
    icon: '🚀',
    bgGradient: 'from-blue-600 to-blue-700',
    borderColor: 'border-blue-500',
    textColor: 'text-white',
    handles: {
      top: false,
      right: true,
      bottom: true,
      left: false,
    },
  },
  controller: {
    label: 'Controller',
    icon: '⚙',
    bgGradient: 'from-purple-600 to-purple-700',
    borderColor: 'border-purple-500',
    textColor: 'text-white',
    handles: {
      top: true,
      right: true,
      bottom: true,
      left: true,
    },
  },
  activity: {
    label: 'Activity',
    icon: '⚡',
    bgGradient: 'from-teal-600 to-teal-700',
    borderColor: 'border-teal-500',
    textColor: 'text-white',
    handles: {
      top: true,
      right: true,
      bottom: true,
      left: true,
    },
  },
};

export const COLOR_MAPPING: Record<NodeType, { border: string; bg: string; text: string; icon: string, shadow: string }> = {
  trigger: {
    border: 'border-blue-500/40',
    bg: 'bg-blue-700/20',
    text: 'text-blue-200',
    icon: 'text-blue-300',
    shadow: 'shadow-blue-500/40'
  },
  controller: {
    border: 'border-purple-500/40',
    bg: 'bg-purple-700/20',
    text: 'text-purple-200',
    icon: 'text-purple-300',
    shadow: 'shadow-purple-500/40',
  },
  activity: {
    border: 'border-teal-500/40',
    bg: 'bg-teal-700/20',
    text: 'text-teal-200',
    icon: 'text-teal-300',
    shadow: 'shadow-teal-500/40',
  },
};
