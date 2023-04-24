export interface ActionResourceTypes {
  applications: string
  cronjobs: string
  daemons: string
  'network-rules': string
  'ssh-keys': string
  servers: string
  services: string
  'ssl-certificates': string
}

export const ACTION_RESOURCE_TYPES: ActionResourceTypes = {
  applications: 'application',
  cronjobs: 'cronjob',
  daemons: 'daemon',
  'network-rules': 'network-rule',
  'ssh-keys': 'ssh-key',
  servers: 'server',
  services: 'service',
  'ssl-certificates': 'ssl-certificate',
}

export enum ResourceTypes {
  applications = 'applications',
  cronjobs = 'cronjobs',
  daemons = 'daemons',
  'network-rules' = 'network-rules',
  services = 'services',
  'ssh-keys' = 'ssh-keys',
  variables = 'variables',
  'ssl-certificates' = 'ssl-certificates',
  files = 'files',
  pipelines = 'pipelines',
  environments = 'environments',
  teams = 'teams',
  roles = 'roles',
  members = 'members',
  pipelineSteps = 'steps',
}

export interface PipelineResourceTypes {
  applications: string
  cronjobs: string
  daemons: string
  'network-rules': string
  'ssh-keys': string
  servers: string
  services: string
  'ssl-certificates': string
}

export const PIPELINE_RESOURCE_TYPES: PipelineResourceTypes = {
  applications: 'application',
  cronjobs: 'cronjob',
  daemons: 'daemon',
  'network-rules': 'network-rule',
  'ssh-keys': 'ssh-key',
  servers: 'server',
  services: 'service',
  'ssl-certificates': 'ssl-certificate',
}

export const resourceTypeHumanReadable: PipelineResourceTypes = {
  applications: 'Application',
  cronjobs: 'Cron Job',
  daemons: 'Daemon',
  'network-rules': 'Network Rule',
  services: 'Service',
  'ssh-keys': 'SSH Key',
  servers: 'Server',
  'ssl-certificates': 'SSL Certificate',
} as const

export const resourceTypeToIconMapper = {
  application: 'devices',
  cronjob: 'alarmOn',
  daemon: 'eye2Line',
  'network-rule': 'security',
  service: 'fillGearFill',
  'ssh-key': 'key',
  server: 'server',
  'ssl-certificate': 'lock',
} as const

export const resourceTypeToIconColorMapper = {
  application: 'applications',
  cronjob: 'cronJob',
  daemon: 'daemon',
  'network-rule': 'networkRule',
  service: 'service',
  'ssh-key': 'sshKey',
  server: 'server',
  'ssl-certificate': 'applications',
} as const
