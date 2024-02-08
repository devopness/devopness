import { SdkModels } from '@devopness/sdk-js'

import type { IconType } from 'src/helpers/iconLoader'
import type { Color } from 'src/helpers/theme'

/**
 * Type of an infrastructure resource managed through a Devopness environment
 */
type ResourceType = Exclude<`${SdkModels.ResourceType}`, 'deployment'>

/**
 * Type of an infrastructure resource managed through a Devopness environment, in plural form
 */
type ResourceTypePlural = `${ResourceType}s`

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

const resourceTypePluralToSingular = {
  // ResourceTypePlural
  applications: 'application',
  cronjobs: 'cronjob',
  daemons: 'daemon',
  'network-rules': 'network-rule',
  networks: 'network',
  servers: 'server',
  services: 'service',
  'ssh-keys': 'ssh-key',
  'ssl-certificates': 'ssl-certificate',
  subnets: 'subnet',
  // DevopnessResourceTypePlural
  environments: 'environment',
  files: 'file',
  members: 'member',
  pipelines: 'pipeline',
  roles: 'role',
  teams: 'team',
  'team-memberships': 'team',
  variables: 'variable',
  projects: 'project',
  'cloud-providers': 'cloud-provider',
  'source-providers': 'source-provider',
  invitations: 'invitation',
  steps: 'step',
} as const satisfies {
  [resourceType in ResourceTypePlural | DevopnessResourceTypePlural]: string
}

// TODO: refactor this code once `resourceTypeHumanReadable` is returned on
// API responses. See https://devopness.atlassian.net/browse/DVN-10013
// and https://staging-api-docs.devopness.com/#tag/Static-Data-Resource-Types/operation/listStaticResourceTypes
const resourceTypePluralToHumanReadable = {
  // ResourceTypePlural
  applications: 'Application',
  cronjobs: 'Cron Job',
  daemons: 'Daemon',
  'network-rules': 'Network Rule',
  services: 'Service',
  'ssh-keys': 'SSH Key',
  'ssl-certificates': 'SSL Certificate',
  servers: 'Server',
  networks: 'Network',
  subnets: 'Subnet',
  // DevopnessResourceTypePlural
  variables: 'Variable',
  files: 'Configuration File',
  pipelines: 'Pipeline',
  environments: 'Environment',
  teams: 'Team',
  roles: 'Role',
  members: 'Member',
  steps: 'Pipeline Step',
  'team-memberships': 'Team membership',
  projects: 'Project',
  'cloud-providers': 'Cloud Provider',
  'source-providers': 'Source Provider',
  invitations: 'Invitation',
} as const satisfies {
  [resourceType in ResourceTypePlural | DevopnessResourceTypePlural]: string
}

// TODO: refactor this code once `resourceTypeHumanReadable` is returned on
// API responses. See https://devopness.atlassian.net/browse/DVN-10013
// and https://staging-api-docs.devopness.com/#tag/Static-Data-Resource-Types/operation/listStaticResourceTypes
const resourceTypePluralToHumanReadablePlural = {
  applications: 'Applications',
  cronjobs: 'Cron Jobs',
  daemons: 'Daemons',
  'network-rules': 'Network Rules',
  services: 'Services',
  'ssh-keys': 'SSH Keys',
  'ssl-certificates': 'SSL Certificates',
  servers: 'Servers',
  networks: 'Networks',
  subnets: 'Subnets',
  // DevopnessResourceTypePlural
  variables: 'Variables',
  files: 'Configuration Files',
  pipelines: 'Pipelines',
  environments: 'Environments',
  teams: 'Teams',
  roles: 'Roles',
  members: 'Members',
  steps: 'Pipeline Steps',
  'team-memberships': 'Team memberships',
} as const satisfies {
  [resourceType in
    | ResourceTypePlural
    | Exclude<
        DevopnessResourceTypePlural,
        'projects' | 'cloud-providers' | 'source-providers' | 'invitations'
      >]: string
}

const resourceTypeToIcon: Readonly<
  Record<ResourceType | DevopnessResourceType, IconType>
> = {
  // ResourceType
  application: 'devices',
  cronjob: 'alarmOn',
  daemon: 'eye2Line',
  network: 'network',
  'network-rule': 'security',
  service: 'fillGearFill',
  'ssh-key': 'key',
  server: 'server',
  'ssl-certificate': 'lock',
  subnet: 'network',
  // DevopnessResourceType
  'cloud-provider': '',
  environment: '',
  file: '',
  member: 'mdGroup',
  pipeline: '',
  project: '',
  role: 'filledCheck',
  'source-provider': '',
  step: '',
  team: '',
  'team-membership': '',
  variable: '',
  invitation: '',
}

const resourceTypeToColor: Readonly<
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

const resourceTypePluralToSdkModel: Readonly<
  Record<ResourceTypePlural, ResourceType>
> = {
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

export type {
  ResourceType,
  ResourceTypePlural,
  DevopnessResourceType,
  DevopnessResourceTypePlural,
}

export {
  resourceTypeToIcon,
  resourceTypeToColor,
  resourceTypePluralToSingular,
  resourceTypePluralToHumanReadable,
  resourceTypePluralToHumanReadablePlural,
  resourceTypePluralToSdkModel,
}
