import { SdkModels } from '@devopness/sdk-js'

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
  environments = 'environments',
  files = 'files',
  members = 'members',
  'network-rules' = 'network-rules',
  pipelines = 'pipelines',
  pipelineSteps = 'steps',
  roles = 'roles',
  servers = 'servers',
  services = 'services',
  'ssh-keys' = 'ssh-keys',
  'ssl-certificates' = 'ssl-certificates',
  teams = 'teams',
  variables = 'variables',
}

export const ResourceTypeInAppToResourceTypeInApiMapper = {
  applications: 'application',
  cronjobs: 'cronjob',
  daemons: 'daemon',
  environments: 'environment',
  files: 'file',
  members: 'member',
  'network-rules': 'network-rule',
  pipelines: 'pipeline',
  roles: 'role',
  servers: 'server',
  services: 'service',
  'ssh-keys': 'ssh-key',
  'ssl-certificates': 'ssl-certificate',
  teams: 'team',
  variables: 'variable',
} as const

export type ResourceTypesInApp =
  keyof typeof ResourceTypeInAppToResourceTypeInApiMapper
export type ResourceTypesInApi =
  (typeof ResourceTypeInAppToResourceTypeInApiMapper)[ResourceTypesInApp]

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

export interface ResourceTypeMapper {
  applications: SdkModels.ResourceType.Application
  cronjobs: SdkModels.ResourceType.Cronjob
  daemons: SdkModels.ResourceType.Daemon
  'network-rules': SdkModels.ResourceType.NetworkRule
  services: SdkModels.ResourceType.Service
  'ssh-keys': SdkModels.ResourceType.SshKey
  servers: SdkModels.ResourceType.Server
  'ssl-certificates': SdkModels.ResourceType.SslCertificate
}

export const resourceTypeMapper: ResourceTypeMapper = {
  applications: SdkModels.ResourceType.Application,
  'network-rules': SdkModels.ResourceType.NetworkRule,
  'ssh-keys': SdkModels.ResourceType.SshKey,
  'ssl-certificates': SdkModels.ResourceType.SslCertificate,
  cronjobs: SdkModels.ResourceType.Cronjob,
  daemons: SdkModels.ResourceType.Daemon,
  servers: SdkModels.ResourceType.Server,
  services: SdkModels.ResourceType.Service,
}
