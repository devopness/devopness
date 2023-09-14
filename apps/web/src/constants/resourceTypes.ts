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
  pipelines: string
  networks: string
  subnets: string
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
  pipelines: 'pipeline',
  networks: 'network',
  subnets: 'subnet',
}

export enum ResourceTypes {
  applications = 'applications',
  cronjobs = 'cronjobs',
  daemons = 'daemons',
  environments = 'environments',
  files = 'files',
  members = 'members',
  networks = 'networks',
  subnets = 'subnets',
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
  'team-memberships' = 'team-memberships',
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
  'team-memberships': 'team',
  variables: 'variable',
  networks: 'network',
  subnets: 'subnet',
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
  networks: string
  subnets: string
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
  networks: 'network',
  subnets: 'subnet',
}

// TODO: refactor this code once `resourceTypeHumanReadable` is returned on
// API responses. See https://devopness.atlassian.net/browse/DVN-10013
// and https://staging-api-docs.devopness.com/#tag/Static-Data-Resource-Types/operation/listStaticResourceTypes
export const resourceTypeHumanReadable = {
  applications: 'Application',
  cronjobs: 'Cron Job',
  daemons: 'Daemon',
  'network-rules': 'Network Rule',
  services: 'Service',
  'ssh-keys': 'SSH Key',
  variables: 'Variable',
  'ssl-certificates': 'SSL Certificate',
  files: 'Configuration File',
  pipelines: 'Pipeline',
  environments: 'Environment',
  teams: 'Team',
  roles: 'Role',
  members: 'Member',
  steps: 'Pipeline Step',
  servers: 'Server',
  'team-memberships': 'Team membership',
  networks: 'Network',
  subnets: 'Subnet',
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
  networks: SdkModels.ResourceType.Network
  subnets: SdkModels.ResourceType.Subnet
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
  networks: SdkModels.ResourceType.Network,
  subnets: SdkModels.ResourceType.Subnet,
}
