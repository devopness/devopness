import { SdkModels } from '@devopness/sdk-js'
import { camelCase } from 'lodash'

import { formatTextToSingular } from 'src/helpers/format'
import type { Icon } from 'src/helpers/iconLoader'
import type { Color } from 'src/helpers/theme'
import type {
  CamelCase,
  Singularize,
  SnakeCase,
  TypeGuardReadonlyArray,
} from 'src/utils/type-guards'
import { isDefined, isObjectKeyValidator } from 'src/utils/type-guards'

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
  | 'child' // @see {@link https://api-docs.devopness.com/#tag/Resource-Links/operation/listResourceLinksByResourceTypeAndLinkType}

/**
 * Type of an Devopness resource, different from an infrastructure resource, in plural form
 */
type DevopnessResourceTypePlural =
  | `${Exclude<DevopnessResourceType, 'child'>}s`
  | 'children'

function formatResourceTypePluralToSingular<
  Resource extends ResourceTypePlural | DevopnessResourceTypePlural,
>(resourceTypePlural: Resource) {
  return formatTextToSingular(resourceTypePlural)
}

type ResourceTypeHumanReadable<
  Resource extends keyof typeof resourceTypePluralToHumanReadablePlural,
> = Singularize<
  Resource extends keyof typeof resourceTypePluralToHumanReadablePlural
    ? (typeof resourceTypePluralToHumanReadablePlural)[Resource]
    : Resource
>

function formatResourceTypePluralToHumanReadable<
  Resource extends keyof typeof resourceTypePluralToHumanReadablePlural,
>(resourceTypePlural: Resource): ResourceTypeHumanReadable<Resource> {
  const resourceHumanReadablePlural = isObjectKeyValidator(
    resourceTypePluralToHumanReadablePlural
  )(resourceTypePlural)
    ? resourceTypePluralToHumanReadablePlural[resourceTypePlural]
    : resourceTypePlural

  if (resourceHumanReadablePlural === 'Children') {
    return 'Child' as ResourceTypeHumanReadable<Resource>
  }

  return formatTextToSingular(
    resourceHumanReadablePlural
  ) as unknown as ResourceTypeHumanReadable<Resource>
}

// TODO: refactor this code once `resourceTypeHumanReadable` is returned on
// API responses. See https://devopness.atlassian.net/browse/DVN-10013
// and https://staging-api-docs.devopness.com/#tag/Static-Data-Resource-Types/operation/listStaticResourceTypes
const resourceTypePluralToHumanReadablePlural = {
  projects: 'Projects',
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
  credentials: 'Credentials',
  // DevopnessResourceTypePlural
  variables: 'Variables',
  files: 'Configuration Files',
  pipelines: 'Pipelines',
  environments: 'Environments',
  teams: 'Teams',
  roles: 'Roles',
  members: 'Team Members',
  steps: 'Pipeline Steps',
  'team-memberships': 'Team memberships',
  actions: 'Actions',
  targets: 'Target Actions',
  children: 'Children',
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
  'ssl-certificate': 'shieldLock',
  subnet: 'network',
  'virtual-host': 'cloudServer',
  credential: 'passkey',
  // DevopnessResourceType
  environment: 'cubes',
  file: undefined,
  member: 'mdGroup',
  pipeline: undefined,
  project: undefined,
  role: 'filledCheck',
  step: undefined,
  team: 'mdGroup',
  'team-membership': 'mdGroup',
  variable: undefined,
  invitation: 'mdGroup',
  'user-team-invitation': undefined,
  'linked-resource': undefined,
  action: undefined,
  target: undefined,
  child: undefined,
} as const satisfies Record<
  ResourceType | DevopnessResourceType,
  Icon | undefined
>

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
  'ssl-certificate': 'tailwind.green.800',
  subnet: 'tailwind.cyan.350',
  'virtual-host': 'tailwind.blue.700',
  credential: 'tailwind.blue.750',
  // DevopnessResourceType
  environment: 'tailwind.orange.600',
  file: 'tailwind.blue.150',
  member: 'tailwind.fuchsia.600',
  pipeline: 'tailwind.blue.150',
  role: 'tailwind.cyan.450',
  team: 'tailwind.fuchsia.600',
  variable: 'tailwind.blue.150',
  project: 'tailwind.blue.150',
  invitation: 'tailwind.blue.150',
  'user-team-invitation': 'tailwind.purple.500',
  'linked-resource': 'tailwind.blue.150',
  action: 'tailwind.blue.150',
  target: 'tailwind.blue.150',
  'team-membership': 'tailwind.blue.150',
  step: 'tailwind.blue.150',
  child: 'tailwind.blue.150',
} as const satisfies Record<ResourceType | DevopnessResourceType, Color>

const resourceTypeToBackgroundColor = {
  // ResourceType
  application: 'tailwind.purple.50',
  cronjob: 'tailwind.yellow.125',
  daemon: 'tailwind.stone.50',
  network: 'tailwind.cyan.10',
  'network-rule': 'tailwind.orange.10',
  server: 'tailwind.cyan.100',
  service: 'tailwind.yellow.50',
  'ssh-key': 'tailwind.red.50',
  'ssl-certificate': 'tailwind.green.125',
  subnet: 'tailwind.cyan.10',
  'virtual-host': 'tailwind.blue.70',
  credential: 'tailwind.blue.25',
  // DevopnessResourceType
  environment: 'tailwind.orange.50',
  file: 'tailwind.white',
  member: 'tailwind.white',
  pipeline: 'tailwind.white',
  role: 'tailwind.cyan.200',
  team: 'tailwind.fuchsia.10',
  variable: 'tailwind.white',
  project: 'tailwind.white',
  invitation: 'tailwind.white',
  'user-team-invitation': 'tailwind.purple.50',
  'linked-resource': 'tailwind.white',
  action: 'tailwind.white',
  target: 'tailwind.white',
  'team-membership': 'tailwind.white',
  step: 'tailwind.white',
  child: 'tailwind.white',
} as const satisfies Record<ResourceType | DevopnessResourceType, Color>

/**
 * Formats resourceType name to access data returned in getEnvironment
 *
 * @see {@link https://api-docs.devopness.com/#tag/Environments/operation/getEnvironment | getEnvironment}
 */
function formatResourceTypePluralToGetEnvironmentResponse(
  resourceTypePlural: ResourceTypePlural
) {
  if (resourceTypePlural === 'cronjobs') return 'cron_jobs'

  return resourceTypePlural.replaceAll('-', '_') as SnakeCase<
    Exclude<ResourceTypePlural, 'cronjobs'>
  >
}

/**
 * List of all resource types currently supported
 *
 * If you need to validate if a string is a resourceTypePlural
 * use the helper isResourceTypePlural
 *
 * @see src/utils/resourceType/index.ts:isResourceTypePlural
 */
const resourceTypePluralOptions = [
  ...Object.values(SdkModels.ResourceType),
  'credential',
]
  .map((resourceType) =>
    resourceType !== 'deployment' ? `${resourceType}s` : undefined
  )
  .filter(isDefined) as unknown as TypeGuardReadonlyArray<ResourceTypePlural>

const resourceTypePluralToSettingsList = {
  applications: [
    'pipelines',
    'variables',
    'files',
  ],
  'ssl-certificates': [
    'pipelines',
  ],
  servers: [
    'pipelines',
    'variables',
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
    'pipelines',
    'variables',
    'files',
  ],
  networks: [
    'pipelines',
  ],
  subnets: [
    'pipelines',
  ],
  'virtual-hosts': [
    'pipelines',
    'variables',
  ],
  credentials: [
    'pipelines',
    'children',
  ],
} as {
  [settingName in ResourceTypePlural]: Extract<
    DevopnessResourceTypePlural,
    'pipelines' | 'variables' | 'files' | 'children'
  >[]
}

const resourceTypePluralWithEditDisabled = [
  'services',
  'subnets',
  'ssl-certificates',
] satisfies ResourceTypePlural[] as unknown as TypeGuardReadonlyArray<ResourceTypePlural>

const resourceTypePluralWithLinkedResourcesHidden = [
  'credentials',
] satisfies ResourceTypePlural[] as unknown as TypeGuardReadonlyArray<ResourceTypePlural>

/**
 * List of all visible environment resource types
 */
const environmentResourceTypePluralOptions = [
  'credentials',
  'networks',
  'servers',
  'applications',
  'virtual-hosts',
  'ssl-certificates',
  'daemons',
  'services',
  'cronjobs',
  'network-rules',
  'ssh-keys',
] as const satisfies ResourceTypePlural[]

/**
 * Apply CamelCase<S> only if S is string
 * useful to apply utility on object keys
 * keyof any // string | number | symbol
 */
type CamelCaseOnlyString<S extends string | number | symbol> = S extends string
  ? CamelCase<S>
  : S

/**
 * Apply Singularize<S> only if S is string
 * useful to apply utility on object keys
 * keyof any // string | number | symbol
 */
type SingularizeOnlyString<S extends string | number | symbol> =
  S extends string ? Singularize<S> : S

/**
 * Apply CamelCase<S> for all object keys
 */
type CamelCasedKeys<O extends any> = {
  [Key in keyof O as CamelCaseOnlyString<Key>]: O[Key]
}

/**
 * Apply Singularize<S> for all object key/value pairs
 */
type SingularizedValues<O extends Record<string, string>> = {
  [Key in keyof O as SingularizeOnlyString<Key>]: Singularize<O[Key]>
}

/**
 * SdkModels.Credential.type human readable format
 */
const CREDENTIAL_TYPE_HUMAN_READABLE = {
  cloudProvider: 'Cloud Provider',
  cloudProviders: 'Cloud Providers',
  sourceProvider: 'Source Provider',
  sourceProviders: 'Source Providers',
} as const

/**
 * Object with resourceTypes that the plural form is not only adding suffix 's'
 *
 * @example
 *
 * The plural of child in english is children
 */
const IRREGULAR_PLURALS_HUMAN_READABLE = {
  child: 'Child',
  children: resourceTypePluralToHumanReadablePlural.children,
} as const

/**
 * Pre-computed resource type human readable values
 *
 * resourceType keys          (project, server, sshKey )
 * => human readable singular (Project, Server, SSH Key)
 *
 * resourceType plural keys (projects, servers, sshKeys )
 * => human readable plural (Projects, Servers, SSH Keys)
 *
 * @example
 *
 * resourceTypeHumanReadable.application  // => 'Application'
 * resourceTypeHumanReadable.applications // => 'Applications'
 *
 * @see {src/constants/resourceTypes.ts:formatResourceTypePluralToHumanReadable}
 * @see {src/constants/resourceTypes.ts:resourceTypePluralToHumanReadablePlural}
 */
const resourceTypeHumanReadable = (
  Object.keys(
    resourceTypePluralToHumanReadablePlural
  ) as (keyof typeof resourceTypePluralToHumanReadablePlural)[]
).reduce(
  (humanReadableObj, resourceTypePlural) => ({
    ...humanReadableObj,
    [formatTextToSingular(camelCase(resourceTypePlural))]:
      formatResourceTypePluralToHumanReadable(resourceTypePlural),
    [camelCase(resourceTypePlural)]:
      resourceTypePluralToHumanReadablePlural[resourceTypePlural],
  }),
  {
    ...CREDENTIAL_TYPE_HUMAN_READABLE,
    ...IRREGULAR_PLURALS_HUMAN_READABLE,
  } as CamelCasedKeys<
    Exclude<
      typeof resourceTypePluralToHumanReadablePlural,
      keyof typeof IRREGULAR_PLURALS_HUMAN_READABLE
    >
  > &
    CamelCasedKeys<
      SingularizedValues<
        Exclude<
          typeof resourceTypePluralToHumanReadablePlural,
          keyof typeof IRREGULAR_PLURALS_HUMAN_READABLE
        >
      >
    > &
    typeof CREDENTIAL_TYPE_HUMAN_READABLE &
    typeof IRREGULAR_PLURALS_HUMAN_READABLE
)

const SELF_HOSTED_SERVER_ICON_COLOR =
  'tailwind.gray.615' as const satisfies Color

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
  formatResourceTypePluralToSingular,
  formatResourceTypePluralToHumanReadable,
  resourceTypePluralWithLinkedResourcesHidden,
  resourceTypeHumanReadable,
  resourceTypePluralToHumanReadablePlural,
  resourceTypePluralOptions,
  formatResourceTypePluralToGetEnvironmentResponse,
  resourceTypePluralToSettingsList,
  resourceTypePluralWithEditDisabled,
  environmentResourceTypePluralOptions,
  SELF_HOSTED_SERVER_ICON_COLOR,
}
