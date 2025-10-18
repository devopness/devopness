import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import type { resourceDataToDetails } from 'src/pages/Resources/Details/helpers'
import { isObjectKeyValidator } from 'src/utils/type-guards'

type SchemaSupportedResourceTypes =
  | ResourceTypePlural
  | Exclude<
      DevopnessResourceTypePlural,
      'actions' | 'targets' | 'linked-resources'
    >
/**
 * Resource schemas used to know which columns should be rendered on summary page
 * To render a nem column to a resource type, it's necessary to add a new entry in this object
 */
const RESOURCE_SCHEMAS = {
  projects: [
    {
      name: 'name',
    },
    {
      name: 'created_by_user',
      header: 'owner',
    },
  ],
  environments: [
    {
      name: 'name',
    },
    {
      name: 'type_human_readable',
      header: 'type',
    },
    {
      alignColumn: 'right',
      name: 'team-memberships',
      header: 'teams',
      tooltip: `
        Number of ${label.teams} in the ${label.environment}.
        Click to view all ${label.teams}.
      `,
    },
    {
      name: 'description',
    },
  ],
  teams: [
    {
      name: 'name',
    },
  ],
  'ssl-certificates': [
    {
      name: 'name',
    },
    {
      name: 'issuer_human_readable',
      header: 'issuer',
    },
    {
      name: 'active',
      header: 'status',
    },
    {
      name: 'last_action_status',
    },
  ],
  credentials: [
    {
      name: 'name',
    },
    {
      name: 'provider_name_human_readable',
      header: 'provider',
    },
    {
      name: 'provider_type_human_readable',
      header: 'provider type',
    },
  ],
  applications: [
    {
      name: 'name',
    },
    {
      name: 'stack',
    },
    {
      name: 'repository',
    },
    {
      name: 'current_version',
    },
    {
      name: 'last_action_status',
    },
  ],
  pipelines: [
    {
      name: 'name',
    },
    {
      name: 'operation_type',
    },
    {
      name: 'updated_at',
    },
  ],
  steps: [
    {
      name: 'name',
    },
    {
      name: 'command',
    },
    {
      name: 'created_at',
    },
    {
      name: 'updated_at',
    },
  ],
  variables: [
    {
      name: 'name',
      header: 'key',
    },
    {
      name: 'value',
    },
    {
      name: 'target_human_readable',
      header: 'target',
    },
    {
      name: 'created_at',
    },
    {
      name: 'updated_at',
    },
  ],
  files: [
    {
      name: 'name',
    },
    {
      name: 'created_at',
    },
    {
      name: 'updated_at',
    },
  ],
  servers: [
    {
      name: 'name',
      header: 'hostname',
    },
    {
      name: 'provider_name_human_readable',
      header: 'provider',
    },
    {
      name: 'server_region',
      header: 'region',
    },
    {
      name: 'ip_address',
    },
    {
      name: 'ssh_port',
    },
    {
      name: 'last_action_status',
    },
  ],
  'network-rules': [
    {
      name: 'name',
    },
    {
      name: 'cidr_block',
      header: 'cidr block / ip range',
    },
    {
      name: 'network_rule_port',
      header: 'port',
    },
    {
      name: 'protocol',
    },
    {
      name: 'direction',
    },
    {
      name: 'last_action_status',
    },
  ],
  cronjobs: [
    {
      name: 'name',
    },
    {
      name: 'command',
    },
    {
      name: 'pattern',
      header: 'frequency',
    },
    {
      name: 'run_as_user',
    },
    {
      name: 'last_action_status',
    },
  ],
  'ssh-keys': [
    {
      name: 'name',
    },
    {
      name: 'fingerprint',
    },
    {
      name: 'last_action_status',
    },
  ],
  daemons: [
    {
      name: 'name',
    },
    {
      name: 'working_directory',
    },
    {
      name: 'command',
    },
    {
      name: 'run_as_user',
    },
    {
      name: 'last_action_status',
    },
  ],
  services: [
    {
      name: 'name',
    },
    {
      name: 'version',
    },
    {
      name: 'last_action_status',
    },
  ],
  networks: [
    {
      name: 'name',
    },
    {
      name: 'provider_name_human_readable',
      header: 'provider',
    },
    {
      name: 'network_region',
      header: 'region',
    },
    {
      name: 'cidr_block',
      header: 'cidr block / ip range',
    },
    {
      name: 'last_action_status',
    },
  ],
  subnets: [
    {
      name: 'name',
    },
    {
      name: 'provider_name_human_readable',
      header: 'provider',
    },
    {
      name: 'network_region',
      header: 'region',
    },
    {
      name: 'subnet_zone',
      header: 'zone',
    },
    {
      name: 'cidr_block',
      header: 'cidr block / ip range',
    },
    {
      name: 'type',
    },
    {
      name: 'last_action_status',
    },
  ],
  roles: [
    {
      name: 'name',
    },
    {
      name: 'description',
    },
  ],
  members: [
    {
      name: 'name',
    },
    {
      name: 'email',
    },
  ],
  invitations: [
    {
      name: 'type',
    },
    {
      name: 'team_invitation_target',
      header: 'target',
    },
    {
      name: 'created_at',
    },
    {
      name: 'expires_at',
    },
    {
      name: 'team_invitation_status',
      header: 'status',
    },
  ],
  'user-team-invitations': [
    {
      name: 'project_name',
    },
    {
      name: 'team_name',
    },
    {
      name: 'created_at',
    },
    {
      name: 'expires_at',
    },
    {
      name: 'team_invitation_status',
      header: 'status',
    },
  ],
  'team-memberships': [
    {
      name: 'team_name',
    },
    {
      name: 'role',
    },
  ],
  'virtual-hosts': [
    {
      name: 'name',
    },
    {
      name: 'type_human_readable',
      header: 'type',
    },
    {
      name: 'root_directory',
    },
    {
      name: 'application_listen_address',
    },
    {
      name: 'ssl_certificate',
    },
    {
      name: 'last_action_status',
    },
  ],
  children: [
    {
      name: 'name',
      header: 'resource',
    },
    {
      name: 'created_at',
    },
    {
      name: 'updated_at',
    },
  ],
  'api-tokens': [
    {
      name: 'name',
    },
    {
      name: 'role',
    },
    {
      name: 'status',
    },
    {
      name: 'expires_at',
      header: 'expiration',
    },
    {
      name: 'created_at',
    },
  ],
  'personal-access-tokens': [
    {
      name: 'name',
    },
    {
      name: 'role',
    },
    {
      name: 'status',
    },
    {
      name: 'expires_at',
      header: 'expiration',
    },
    {
      name: 'created_at',
    },
  ],
} as const satisfies Record<
  SchemaSupportedResourceTypes,
  NonNullable<
    Array<
      ResourceSummaryTableProps['schema'][number] & {
        name: keyof typeof resourceDataToDetails
      }
    >
  >
>

/**
 * Resource fields to be rendered on details page not defined in RESOURCE_SCHEMAS
 */
const RESOURCE_DETAILS_EXTRA_FIELDS = {
  applications: [
    'credential',
    'virtual_hosts',
    'daemons',
  ],
  cronjobs: [
    'is_auto_generated',
  ],
  daemons: [
    'process_count',
    'is_auto_generated',
  ],
  files: [
    'value',
    'description',
  ],
  networks: [
    'credential',
  ],
  'network-rules': [
    'is_auto_generated',
  ],
  servers: [
    'credential',
    'server_instance_type',
    'server_storage_size',
    'os_version_code',
    'max_parallel_actions',
    'status',
  ],
  services: [
    'description',
    'is_auto_generated',
  ],
  subnets: [
    'credential',
  ],
  variables: [
    'variable_hidden',
    'description',
  ],
  'virtual-hosts': [
    'application',
  ],
} as const satisfies {
  [label in SchemaSupportedResourceTypes]?: (keyof typeof resourceDataToDetails)[]
}

/**
 * Resource fields used to know which fields should be rendered on details page
 *
 * Merges RESOURCE_SCHEMAS & RESOURCE_DETAILS_EXTRA_FIELDS
 */
const RESOURCE_FIELDS = Object.entries(RESOURCE_SCHEMAS).reduce(
  (
    resourceDetailsSection,
    [
      resourceTypePlural,
      fields,
    ]
  ) => ({
    ...resourceDetailsSection,
    [resourceTypePlural]: [
      ...fields
        .map(({ name }) => name)
        .filter((name) => name !== 'last_action_status'),
      ...(isObjectKeyValidator(RESOURCE_DETAILS_EXTRA_FIELDS)(
        resourceTypePlural
      )
        ? RESOURCE_DETAILS_EXTRA_FIELDS[resourceTypePlural]
        : []),
    ].filter((name) => name !== 'updated_at' && name !== 'created_at'),
  }),
  {} as Record<
    SchemaSupportedResourceTypes,
    (keyof typeof resourceDataToDetails)[]
  >
)

export { RESOURCE_SCHEMAS, RESOURCE_FIELDS }
