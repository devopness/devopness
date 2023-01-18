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
