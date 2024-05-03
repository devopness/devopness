import { SdkModels } from '@devopness/sdk-js'

import type { IconType } from 'src/helpers/iconLoader'
import type { Color } from 'src/helpers/theme'
import type { TypeGuardReadonlyArray } from 'src/utils/type-guards'
import { isDefined } from 'src/utils/type-guards'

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
  | 'action' // @see {@link https://api-docs.devopness.com/#tag/Actions}
  | 'target' // action target @see {@link https://api-docs.devopness.com/#tag/Actions/operation/listActionsByTargetResourceType}
  | 'project'
  | 'cloud-provider' // cloud provider credential @see {@link https://api-docs.devopness.com/#tag/Cloud-Providers-Credentials}
  | 'source-provider' // source provider credential @see {@link https://api-docs.devopness.com/#tag/Source-Providers}
  | 'environment'
  | 'team'
  | 'invitation' // @see {@link https://api-docs.devopness.com/#tag/Teams-Invitations}
  | 'user-team-invitation' // @see {@link https://api-docs.devopness.com/#tag/Users-Team-Invitations}
  | 'member' // @see {@link https://api-docs.devopness.com/#tag/Teams-Members}
  | 'team-membership' // @see {@link https://api-docs.devopness.com/#tag/Environments-Team-Memberships}
  | 'role'
  | 'variable'
  | 'pipeline'
  | 'step' // @see {@link https://api-docs.devopness.com/#tag/Pipelines-Steps}
  | 'file'
  | 'linked-resource' // @see {@link https://api-docs.devopness.com/#tag/Resource-Links}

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
  'virtual-hosts': 'virtual-host',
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
  'user-team-invitations': 'user-team-invitation',
  'linked-resources': 'linked-resource',
  actions: 'action',
  targets: 'target',
  steps: 'step',
} as const satisfies Record<
  ResourceTypePlural | DevopnessResourceTypePlural,
  string
>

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
  'virtual-hosts': 'Virtual Host',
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
  'user-team-invitations': 'Invitation',
  'linked-resources': 'Linked Resource',
  actions: 'Action',
  targets: 'Target Action',
} as const satisfies Record<
  ResourceTypePlural | DevopnessResourceTypePlural,
  string
>

// TODO: refactor this code once `resourceTypeHumanReadable` is returned on
// API responses. See https://devopness.atlassian.net/browse/DVN-10013
// and https://staging-api-docs.devopness.com/#tag/Static-Data-Resource-Types/operation/listStaticResourceTypes
const resourceTypePluralToHumanReadablePlural = {
  projects: 'Projects',
  'cloud-providers': 'Cloud Providers',
  'source-providers': 'Source Providers',
  invitations: 'Invitations',
  'user-team-invitations': 'Invitations',
  'linked-resources': 'Linked Resources',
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
  'virtual-hosts': 'Virtual Hosts',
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
  actions: 'Actions',
  targets: 'Target Actions',
} as const satisfies Record<
  ResourceTypePlural | DevopnessResourceTypePlural,
  string
>

const resourceTypeToIcon = {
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
  'virtual-host': 'cloudServer',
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
  'user-team-invitation': '',
  'linked-resource': '',
  action: '',
  target: '',
} as const satisfies Record<ResourceType | DevopnessResourceType, IconType>

const resourceTypeToColor = {
  // ResourceType
  application: 'tailwind.purple.500',
  cronjob: 'tailwind.yellow.700',
  daemon: 'tailwind.cyan.950',
  network: 'tailwind.cyan.350',
  'network-rule': 'tailwind.orange.500',
  service: 'tailwind.brown.400',
  server: 'tailwind.blue.500',
  'ssh-key': 'tailwind.red.400',
  'ssl-certificate': 'tailwind.purple.500',
  subnet: 'tailwind.cyan.350',
  'virtual-host': 'tailwind.blue.700',
  // DevopnessResourceType
  environment: 'tailwind.orange.600',
  file: 'tailwind.purple.500',
  member: 'tailwind.fuchsia.600',
  pipeline: 'tailwind.purple.500',
  role: 'tailwind.cyan.450',
  team: 'tailwind.fuchsia.600',
  variable: 'tailwind.purple.500',
  project: 'tailwind.purple.500',
  'cloud-provider': 'tailwind.purple.500',
  'source-provider': 'tailwind.purple.500',
  invitation: 'tailwind.purple.500',
  'user-team-invitation': 'tailwind.purple.500',
  'linked-resource': 'tailwind.purple.500',
  action: 'tailwind.purple.500',
  target: 'tailwind.purple.500',
  'team-membership': 'tailwind.purple.500',
  step: 'tailwind.purple.500',
} as const satisfies Record<ResourceType | DevopnessResourceType, Color>

const resourceTypeToBackgroundColor = {
  // ResourceType
  application: 'tailwind.blue.50',
  cronjob: 'tailwind.yellow.125',
  daemon: 'tailwind.cyan.50',
  network: 'tailwind.cyan.10',
  'network-rule': 'tailwind.orange.10',
  server: 'tailwind.cyan.100',
  service: 'tailwind.yellow.50',
  'ssh-key': 'tailwind.red.50',
  'ssl-certificate': 'tailwind.purple.500',
  subnet: 'tailwind.cyan.10',
  'virtual-host': 'tailwind.blue.70',
  // DevopnessResourceType
  environment: 'tailwind.orange.50',
  file: 'tailwind.purple.500',
  member: 'tailwind.purple.500',
  pipeline: 'tailwind.purple.500',
  role: 'tailwind.purple.500',
  team: 'tailwind.purple.500',
  variable: 'tailwind.purple.500',
  project: 'tailwind.purple.500',
  'cloud-provider': 'tailwind.purple.500',
  'source-provider': 'tailwind.purple.500',
  invitation: 'tailwind.purple.500',
  'user-team-invitation': 'tailwind.purple.500',
  'linked-resource': 'tailwind.purple.500',
  action: 'tailwind.purple.500',
  target: 'tailwind.purple.500',
  'team-membership': 'tailwind.purple.500',
  step: 'tailwind.purple.500',
} as const satisfies Record<ResourceType | DevopnessResourceType, Color>

const resourceTypePluralToSdkModel = {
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
  'virtual-hosts': SdkModels.ResourceType.VirtualHost,
} as const satisfies Record<ResourceTypePlural, ResourceType>

/**
 * Mapper to access data returned in getEnvironment for a ResourceType
 *
 * @see {@link https://api-docs.devopness.com/#tag/Environments/operation/getEnvironment | getEnvironment}
 */
const resourceTypePluralToGetEnvironmentResponse = {
  networks: 'networks',
  servers: 'servers',
  applications: 'applications',
  services: 'services',
  'ssh-keys': 'ssh_keys',
  cronjobs: 'cron_jobs',
  daemons: 'daemons',
  'network-rules': 'network_rules',
  'virtual-hosts': 'virtual_hosts',
  'ssl-certificates': 'ssl_certificates',
} as const satisfies {
  [key in Exclude<ResourceTypePlural, 'subnets'>]: string
}

const resourceTypePluralOptions = Object.values(SdkModels.ResourceType)
  .map((resourceType) =>
    resourceType !== 'deployment' ? `${resourceType}s` : undefined
  )
  .filter(isDefined) as unknown as TypeGuardReadonlyArray<
  Exclude<ResourceTypePlural, 'virtual-hosts'>
>

const resourceTypePluralToSettingsList = {
  applications: [
    'variables',
    'files',
    'pipelines',
  ],
  'ssl-certificates': [
    'pipelines',
  ],
  servers: [
    'pipelines',
  ],
  'network-rules': [
    'pipelines',
  ],
  cronjobs: [
    'pipelines',
  ],
  'ssh-keys': [
    'pipelines',
  ],
  daemons: [
    'pipelines',
  ],
  services: [
    'variables',
    'files',
    'pipelines',
  ],
  networks: [
    'pipelines',
  ],
  subnets: [
    'pipelines',
  ],
  'virtual-hosts': [
    'variables',
    'files',
    'pipelines',
  ],
} as const satisfies {
  [settingName in ResourceTypePlural]: Extract<
    DevopnessResourceTypePlural,
    'pipelines' | 'variables' | 'files'
  >[]
}

const resourceTypePluralWithEditDisabled = [
  'services',
  'networks',
  'subnets',
  'ssl-certificates',
] satisfies ResourceTypePlural[] as unknown as TypeGuardReadonlyArray<ResourceTypePlural>

export type {
  ResourceType,
  ResourceTypePlural,
  DevopnessResourceType,
  DevopnessResourceTypePlural,
}

export {
  resourceTypeToIcon,
  resourceTypeToColor,
  resourceTypeToBackgroundColor,
  resourceTypePluralToSingular,
  resourceTypePluralToHumanReadable,
  resourceTypePluralToHumanReadablePlural,
  resourceTypePluralToSdkModel,
  resourceTypePluralOptions,
  resourceTypePluralToGetEnvironmentResponse,
  resourceTypePluralToSettingsList,
  resourceTypePluralWithEditDisabled,
}
