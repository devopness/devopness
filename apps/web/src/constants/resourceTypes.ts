import { SdkModels } from '@devopness/sdk-js'

import type { IconType } from 'src/helpers/iconLoader'
import type { Color } from 'src/helpers/theme'

enum ResourceTypes {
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

const ResourceTypeInAppToResourceTypeInApiMapper = {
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

/**
 * Type of an infrastructure resource managed through a Devopness environment
 */
type ResourceType = Exclude<`${SdkModels.ResourceType}`, 'deployment'>

/**
 * Type of an infrastructure resource managed through a Devopness environment, in plural form
 */
type ResourceTypePlural = `${ResourceType}s`

/**
 * Type of an infrastructure resource managed through a Devopness environment, in plural form
 *
 * @deprecated use `ResourceTypePlural`
 */
type ResourceTypesInApp =
  keyof typeof ResourceTypeInAppToResourceTypeInApiMapper

/**
 * Type of an infrastructure resource managed through a Devopness environment
 *
 * @deprecated use `ResourceType`
 */
type ResourceTypesInApi =
  (typeof ResourceTypeInAppToResourceTypeInApiMapper)[ResourceTypesInApp]

interface PipelineResourceTypes {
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

const PIPELINE_RESOURCE_TYPES: PipelineResourceTypes = {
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
const resourceTypeHumanReadable = {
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

const resourceTypeHumanReadableFromSdk = {
  [SdkModels.ResourceType.Application]: 'Application',
  [SdkModels.ResourceType.Cronjob]: 'Cron Job',
  [SdkModels.ResourceType.Daemon]: 'Daemon',
  [SdkModels.ResourceType.NetworkRule]: 'Network Rule',
  [SdkModels.ResourceType.Service]: 'Service',
  [SdkModels.ResourceType.SshKey]: 'SSH Key',
  [SdkModels.ResourceType.SslCertificate]: 'SSL Certificate',
  [SdkModels.ResourceType.Server]: 'Server',
  [SdkModels.ResourceType.Network]: 'Network',
  [SdkModels.ResourceType.Subnet]: 'Subnet',
  [SdkModels.ResourceType.Deployment]: 'Deployment',
} as const

const resourceTypeToIconMapper: Readonly<Record<ResourceTypesInApi, IconType>> =
  {
    application: 'devices',
    cronjob: 'alarmOn',
    daemon: 'eye2Line',
    environment: '',
    file: '',
    member: '',
    network: 'network',
    'network-rule': 'security',
    pipeline: '',
    role: '',
    service: 'fillGearFill',
    'ssh-key': 'key',
    server: 'server',
    'ssl-certificate': 'lock',
    team: '',
    variable: '',
    subnet: 'network',
  }

const resourceTypeToIconColorMapper: Readonly<
  Record<ResourceTypesInApi, Color>
> = {
  application: 'applications',
  cronjob: 'cronJob',
  daemon: 'daemon',
  environment: 'environment',
  file: 'primary',
  member: 'teams',
  network: 'network',
  'network-rule': 'networkRule',
  pipeline: 'primary',
  role: 'roles',
  service: 'service',
  'ssh-key': 'sshKey',
  server: 'server',
  'ssl-certificate': 'applications',
  team: 'teams',
  variable: 'primary',
  subnet: 'network',
}

const resourceTypeMapper: Readonly<Record<ResourceTypePlural, ResourceType>> = {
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
} as const

export type {
  ResourceTypesInApp,
  ResourceTypesInApi,
  PipelineResourceTypes,
  ResourceType,
  ResourceTypePlural,
}

export {
  ResourceTypes,
  ResourceTypeInAppToResourceTypeInApiMapper,
  PIPELINE_RESOURCE_TYPES,
  resourceTypeHumanReadable,
  resourceTypeToIconMapper,
  resourceTypeMapper,
  resourceTypeToIconColorMapper,
  resourceTypeHumanReadableFromSdk,
}
