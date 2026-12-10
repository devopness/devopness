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
} from 'src/utils/typeGuards'
import { isDefined, isObjectKeyValidator } from 'src/utils/typeGuards'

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
  | 'api-token'
  | 'personal-access-token'
  | 'organization'

/**
 * Type of an Devopness resource, different from an infrastructure resource, in plural form
 */
type DevopnessResourceTypePlural =
  | `${Exclude<DevopnessResourceType, 'child'>}s`
  | 'children'

/**
 * Resource types that can appear in a resource card's preview list —
 * i.e. their SDK model has `id`/`name` fields, unlike other
 * `DevopnessResourceTypePlural` members (e.g. `members`, `invitations`)
 */
type CardContentResourceTypePlural =
  | Extract<
      DevopnessResourceTypePlural,
      'environments' | 'teams' | 'roles' | 'api-tokens'
    >
  | ResourceTypePlural

/**
 * List of resource types that can be targets for resource actions
 *
 * This constant defines which resource types can be selected as targets
 * when performing actions on other resources. For example, when deploying
 * an application, you can select specific servers as targets.
 *
 * @example
 * - Servers can be targets (e.g., for application deployments)
 * - Networks cannot be targets
 */
const ALLOWED_TARGET_RESOURCE_TYPES = [
  'server',
] satisfies ResourceType[] as unknown as TypeGuardReadonlyArray<ResourceType>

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
  'api-tokens': 'API Tokens',
  'personal-access-tokens': 'Personal Access Tokens',
  organizations: 'Organizations',
} as const satisfies Record<
  ResourceTypePlural | DevopnessResourceTypePlural,
  string
>

const resourceTypeToIcon = {
  // ResourceType
  application: 'devices',
  cronjob: 'alarm',
  daemon: 'eyeOutline',
  network: 'network',
  'network-rule': 'security',
  service: 'gear',
  'ssh-key': 'key',
  server: 'server',
  'ssl-certificate': 'shieldLock',
  subnet: 'treeView',
  'virtual-host': 'serverCloud',
  credential: 'passkey',
  // DevopnessResourceType
  environment: 'cubes',
  file: undefined,
  member: 'group',
  pipeline: undefined,
  project: 'folder',
  role: 'shield',
  step: undefined,
  team: 'group',
  'team-membership': 'group',
  variable: undefined,
  invitation: 'group',
  'user-team-invitation': undefined,
  'linked-resource': undefined,
  action: undefined,
  target: undefined,
  child: undefined,
  'api-token': 'key',
  'personal-access-token': 'key',
  organization: 'organization',
} as const satisfies Record<
  ResourceType | DevopnessResourceType,
  Icon | undefined
>

const resourceTypeToColor = {
  // ResourceType
  application: 'purple.800',
  cronjob: 'amber.800',
  daemon: 'cyan.800',
  network: 'cyan.400',
  'network-rule': 'orange.500',
  service: 'brown.400',
  server: 'blue.500',
  'ssh-key': 'red.400',
  'ssl-certificate': 'green.800',
  subnet: 'blue.500',
  'virtual-host': 'blue.700',
  credential: 'blue.750',
  // DevopnessResourceType
  environment: 'orange.600',
  file: 'purple.275',
  member: 'fuchsia.600',
  pipeline: 'purple.275',
  role: 'cyan.400',
  team: 'fuchsia.600',
  variable: 'purple.275',
  project: 'gray.615',
  invitation: 'fuchsia.600',
  'user-team-invitation': 'fuchsia.600',
  'linked-resource': 'purple.275',
  action: 'purple.275',
  target: 'purple.275',
  'team-membership': 'fuchsia.600',
  step: 'purple.275',
  child: 'purple.275',
  'api-token': 'red.600',
  'personal-access-token': 'amber.500',
  organization: 'blue.750',
} as const satisfies Record<ResourceType | DevopnessResourceType, Color>

const resourceTypeToBackgroundColor = {
  // ResourceType
  application: 'purple.50',
  cronjob: 'orange.100',
  daemon: 'stone.50',
  network: 'cyan.200',
  'network-rule': 'orange.10',
  server: 'cyan.50',
  service: 'brown.50',
  'ssh-key': 'red.50',
  'ssl-certificate': 'green.125',
  subnet: 'blue.100',
  'virtual-host': 'blue.50',
  credential: 'gray.200',
  // DevopnessResourceType
  environment: 'orange.50',
  file: 'white',
  member: 'fuchsia.10',
  pipeline: 'white',
  role: 'cyan.200',
  team: 'fuchsia.10',
  variable: 'white',
  project: 'gray.200',
  invitation: 'fuchsia.10',
  'user-team-invitation': 'fuchsia.10',
  'linked-resource': 'white',
  action: 'white',
  target: 'white',
  'team-membership': 'fuchsia.10',
  step: 'white',
  child: 'white',
  'api-token': 'red.50',
  'personal-access-token': 'amber.50',
  organization: 'gray.200',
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
// `credential` is appended for backwards compatibility with SDK versions
// that did not include it in `ResourceType`; the Set dedupes it when they do.
const resourceTypePluralOptions = [
  ...new Set([...Object.values(SdkModels.ResourceType), 'credential']),
]
  .map((resourceType) =>
    resourceType !== 'deployment' ? `${resourceType}s` : undefined
  )
  .filter(isDefined) as unknown as TypeGuardReadonlyArray<ResourceTypePlural>

const resourceTypePluralToSettingsList = {
  applications: ['pipelines', 'variables', 'files'],
  'ssl-certificates': [],
  servers: ['variables'],
  'network-rules': [],
  cronjobs: [],
  'ssh-keys': [],
  daemons: [],
  services: ['variables', 'files'],
  networks: [],
  subnets: [],
  'virtual-hosts': ['variables'],
  credentials: ['children'],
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
  'networks',
  'subnets',
  'servers',
  'applications',
  'virtual-hosts',
  'ssl-certificates',
  'daemons',
  'services',
  'cronjobs',
  'network-rules',
  'ssh-keys',
] satisfies ResourceTypePlural[] as unknown as TypeGuardReadonlyArray<ResourceTypePlural>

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
type CamelCasedKeys<O> = {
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

/**
 * Maximum number of resources per page
 *
 * > "By default 20 items are returned per page.
 * > A custom page size up to 100 can be set
 * > with the per_page parameter"
 *
 * @see {@link https://api-docs.devopness.com/#tag/API-Reference/Responses | Pagination}
 */
const MAX_RESOURCES_PER_PAGE = 100

/**
 * Number of resources shown in a resource card's preview list, and the page
 * size used when fetching them (fetching more would be wasted work, since
 * the card never displays more than this many)
 */
const CARD_CONTENT_PREVIEW_LENGTH = 3

const SELF_HOSTED_SERVER_ICON_COLOR = 'gray.615' as const satisfies Color

/**
 * Resource types that can only be managed by the organization owner
 */
const organizationOwnerOnlyResourceTypes = [
  'api-tokens',
  'organizations',
] satisfies DevopnessResourceTypePlural[] as unknown as TypeGuardReadonlyArray<DevopnessResourceTypePlural>

export type {
  ResourceType,
  ResourceTypePlural,
  DevopnessResourceType,
  DevopnessResourceTypePlural,
  CardContentResourceTypePlural,
}

export {
  ALLOWED_TARGET_RESOURCE_TYPES,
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
  organizationOwnerOnlyResourceTypes,
  MAX_RESOURCES_PER_PAGE,
  CARD_CONTENT_PREVIEW_LENGTH,
  SELF_HOSTED_SERVER_ICON_COLOR,
}
