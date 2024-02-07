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
 * @deprecated use `ResourceTypePlural | DevopnessResourceTypePlural`
 */
type ResourceTypesInApp =
  keyof typeof ResourceTypeInAppToResourceTypeInApiMapper

/**
 * Type of an Devopness resource, different from an infrastructure resource
 */
type DevopnessResourceType =
  | 'project'
  | 'cloud-provider' // cloud provider credential @see {@link https://staging-api-docs.devopness.com/#tag/Cloud-Providers-Credentials}
  | 'source-provider' // source provider credential @see {@link https://staging-api-docs.devopness.com/#tag/Source-Providers}
  | 'environment'
  | 'team'
  | 'invitation' // @see {@link https://staging-api-docs.devopness.com/#tag/Teams-Invitations}
  | 'member' // @see {@link https://api-docs.devopness.com/#tag/Teams-Members}
  | 'team-membership' // @see {@link https://staging-api-docs.devopness.com/#tag/Environments-Team-Memberships}
  | 'role'
  | 'variable'
  | 'pipeline'
  | 'step' // @see {@link https://staging-api-docs.devopness.com/#tag/Pipelines-Steps}
  | 'file'

/**
 * Type of an Devopness resource, different from an infrastructure resource, in plural form
 */
type DevopnessResourceTypePlural = `${DevopnessResourceType}s`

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
const resourceTypeHumanReadableFromSdkPlural = {
  [SdkModels.ResourceType.Application]: 'Applications',
  [SdkModels.ResourceType.Cronjob]: 'Cron Jobs',
  [SdkModels.ResourceType.Daemon]: 'Daemons',
  [SdkModels.ResourceType.NetworkRule]: 'Network Rules',
  [SdkModels.ResourceType.Service]: 'Services',
  [SdkModels.ResourceType.SshKey]: 'SSH Keys',
  [SdkModels.ResourceType.SslCertificate]: 'SSL Certificates',
  [SdkModels.ResourceType.Server]: 'Servers',
  [SdkModels.ResourceType.Network]: 'Networks',
  [SdkModels.ResourceType.Subnet]: 'Subnets',
  [SdkModels.ResourceType.Deployment]: 'Deployments',
} as const

const resourceTypeToIconMapper: Readonly<
  Record<ResourceType | DevopnessResourceType, IconType>
> = {
  application: 'devices',
  cronjob: 'alarmOn',
  daemon: 'eye2Line',
  environment: '',
  file: '',
  member: 'mdGroup',
  network: 'network',
  'network-rule': 'security',
  pipeline: '',
  role: 'filledCheck',
  service: 'fillGearFill',
  'ssh-key': 'key',
  server: 'server',
  'ssl-certificate': 'lock',
  team: '',
  variable: '',
  subnet: 'network',
  project: '',
  'cloud-provider': '',
  'source-provider': '',
  invitation: '',
  'team-membership': '',
  step: '',
}

const resourceTypeToIconColorMapper: Readonly<
  Record<ResourceType | DevopnessResourceType, Color>
> = {
  // ResourceType
  application: 'tailwind.purple.500',
  cronjob: 'tailwind.yellow.700',
  daemon: 'tailwind.cyan.950',
  network: 'tailwind.cyan.350',
  'network-rule': 'tailwind.orange.500',
  service: 'tailwind.brown.400',
  'ssh-key': 'tailwind.red.400',
  'ssl-certificate': 'tailwind.purple.500',
  subnet: 'tailwind.cyan.350',
  // DevopnessResourceType
  environment: 'tailwind.orange.600',
  file: 'tailwind.purple.500',
  member: 'tailwind.fuchsia.600',
  pipeline: 'tailwind.purple.500',
  role: 'tailwind.cyan.450',
  server: 'tailwind.blue.500',
  team: 'tailwind.fuchsia.600',
  variable: 'tailwind.purple.500',
  project: 'tailwind.purple.500',
  'cloud-provider': 'tailwind.purple.500',
  'source-provider': 'tailwind.purple.500',
  invitation: 'tailwind.purple.500',
  'team-membership': 'tailwind.purple.500',
  step: 'tailwind.purple.500',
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
  DevopnessResourceType,
  DevopnessResourceTypePlural,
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
  resourceTypeHumanReadableFromSdkPlural,
}
