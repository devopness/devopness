import type { resourceDataToDetails } from '@components/Resources/Details/helpers'
import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'
import { resourceTypeHumanReadable as label } from 'src/constants/resourceTypes'
import { isObjectKeyValidator } from 'src/utils/typeGuards'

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
  organizations: [
    {
      name: 'name',
      label: 'Name',
    },
  ],
  projects: [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'organization',
      header: 'organization',
      label: 'Organization',
    },
  ],
  environments: [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'type_human_readable',
      header: 'type',
      label: 'Type',
    },
    {
      alignColumn: 'right',
      name: 'team-memberships',
      header: 'teams',
      label: 'Teams',
      tooltip: `
        Number of ${label.teams} in the ${label.environment}.
        Click to view all ${label.teams}.
      `,
    },
    {
      name: 'description',
      label: 'Description',
    },
  ],
  teams: [
    {
      name: 'name',
      label: 'Name',
    },
  ],
  'ssl-certificates': [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'issuer_human_readable',
      header: 'issuer',
      label: 'Issuer',
    },
    {
      name: 'active',
      header: 'status',
      label: 'Status',
    },
    {
      name: 'last_action_status',
      header: 'last action status',
      label: 'Last Action Status',
    },
  ],
  credentials: [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'provider_name_human_readable',
      header: 'provider',
      label: 'Provider',
    },
    {
      name: 'provider_type_human_readable',
      header: 'provider type',
      label: 'Provider Type',
    },
    {
      name: 'connection_type',
      header: 'connection type',
      label: 'Connection Type',
    },
  ],
  applications: [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'stack',
      label: 'Stack',
    },
    {
      name: 'repository',
      label: 'Repository',
    },
    {
      name: 'current_version',
      label: 'Current Version',
    },
    {
      name: 'last_action_status',
      label: 'Last Action Status',
    },
  ],
  pipelines: [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'operation_type',
      label: 'Operation Type',
    },
    {
      name: 'updated_at',
      label: 'Updated At',
    },
  ],
  steps: [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'command',
      label: 'Command',
    },
    {
      name: 'created_at',
      label: 'Created At',
    },
    {
      name: 'updated_at',
      label: 'Updated At',
    },
  ],
  variables: [
    {
      name: 'name',
      header: 'key',
      label: 'Key',
    },
    {
      name: 'value',
      label: 'Value',
    },
    {
      name: 'target_human_readable',
      header: 'target',
      label: 'Target',
    },
    {
      name: 'created_at',
      label: 'Created At',
    },
    {
      name: 'updated_at',
      label: 'Updated At',
    },
  ],
  files: [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'created_at',
      label: 'Created At',
    },
    {
      name: 'updated_at',
      label: 'Updated At',
    },
  ],
  servers: [
    {
      name: 'name',
      header: 'hostname',
      label: 'Hostname',
    },
    {
      name: 'provider_name_human_readable',
      header: 'provider',
      label: 'Provider',
    },
    {
      name: 'server_region',
      header: 'region',
      label: 'Region',
    },
    {
      name: 'ip_address',
      label: 'IP Address',
    },
    {
      name: 'ssh_port',
      label: 'SSH Port',
    },
    {
      name: 'last_action_status',
      label: 'Last Action Status',
    },
  ],
  'network-rules': [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'cidr_block',
      header: 'cidr block / ip range',
      label: 'CIDR Block / IP Range',
    },
    {
      name: 'network_rule_port',
      header: 'port',
      label: 'Port',
    },
    {
      name: 'protocol',
      label: 'Protocol',
    },
    {
      name: 'direction',
      label: 'Direction',
    },
    {
      name: 'last_action_status',
      label: 'Last Action Status',
    },
  ],
  cronjobs: [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'command',
      label: 'Command',
    },
    {
      name: 'pattern',
      header: 'frequency',
      label: 'Frequency',
    },
    {
      name: 'run_as_user',
      label: 'Run As User',
    },
    {
      name: 'last_action_status',
      label: 'Last Action Status',
    },
  ],
  'ssh-keys': [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'fingerprint',
      label: 'Fingerprint',
    },
    {
      name: 'last_action_status',
      label: 'Last Action Status',
    },
  ],
  daemons: [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'working_directory',
      label: 'Working Directory',
    },
    {
      name: 'command',
      label: 'Command',
    },
    {
      name: 'run_as_user',
      label: 'Run As User',
    },
    {
      name: 'last_action_status',
      label: 'Last Action Status',
    },
  ],
  services: [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'version',
      label: 'Version',
    },
    {
      name: 'last_action_status',
      label: 'Last Action Status',
    },
  ],
  networks: [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'provider_name_human_readable',
      header: 'provider',
      label: 'Provider',
    },
    {
      name: 'network_region',
      header: 'region',
      label: 'Region',
    },
    {
      name: 'cidr_block',
      header: 'cidr block / ip range',
      label: 'CIDR Block / IP Range',
    },
    {
      name: 'last_action_status',
      label: 'Last Action Status',
    },
  ],
  subnets: [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'provider_name_human_readable',
      header: 'provider',
      label: 'Provider',
    },
    {
      name: 'network_region',
      header: 'region',
      label: 'Region',
    },
    {
      name: 'subnet_zone',
      header: 'zone',
      label: 'Zone',
    },
    {
      name: 'cidr_block',
      header: 'cidr block / ip range',
      label: 'CIDR Block / IP Range',
    },
    {
      name: 'type',
      label: 'Type',
    },
    {
      name: 'last_action_status',
      label: 'Last Action Status',
    },
  ],
  roles: [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'description',
      label: 'Description',
    },
  ],
  members: [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'email',
      label: 'Email',
    },
  ],
  invitations: [
    {
      name: 'type',
      label: 'Type',
    },
    {
      name: 'created_at',
      label: 'Created At',
    },
    {
      name: 'expires_at',
      label: 'Expires At',
    },
    {
      name: 'team_invitation_status',
      header: 'status',
      label: 'Status',
    },
  ],
  'user-team-invitations': [
    {
      name: 'organization_name',
      label: 'Organization Name',
    },
    {
      name: 'team_name',
      label: 'Team Name',
    },
    {
      name: 'created_at',
      label: 'Created At',
    },
    {
      name: 'expires_at',
      label: 'Expires At',
    },
    {
      name: 'team_invitation_status',
      header: 'status',
      label: 'Status',
    },
  ],
  'team-memberships': [
    {
      name: 'team_name',
      label: 'Team Name',
    },
    {
      name: 'role',
      label: 'Role',
    },
  ],
  'virtual-hosts': [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'type_human_readable',
      header: 'type',
      label: 'Type',
    },
    {
      name: 'root_directory',
      label: 'Root Directory',
    },
    {
      name: 'application_listen_address',
      label: 'Application Listen Address',
    },
    {
      name: 'ssl_certificate',
      label: 'SSL Certificate',
    },
    {
      name: 'last_action_status',
      label: 'Last Action Status',
    },
  ],
  children: [
    {
      name: 'name',
      header: 'resource',
      label: 'Resource',
    },
    {
      name: 'created_at',
      label: 'Created At',
    },
    {
      name: 'updated_at',
      label: 'Updated At',
    },
  ],
  'api-tokens': [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'role',
      label: 'Role',
    },
    {
      name: 'status',
      label: 'Status',
    },
    {
      name: 'expires_at',
      header: 'expiration',
      label: 'Expiration',
    },
    {
      name: 'created_at',
      label: 'Created At',
    },
  ],
  'personal-access-tokens': [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'role',
      label: 'Role',
    },
    {
      name: 'status',
      label: 'Status',
    },
    {
      name: 'expires_at',
      header: 'expiration',
      label: 'Expiration',
    },
    {
      name: 'created_at',
      label: 'Created At',
    },
  ],
  'connected-apps': [
    {
      name: 'name',
      label: 'Name',
    },
    {
      name: 'connected_at',
      label: 'Connected At',
    },
    {
      name: 'last_connection_at',
      label: 'Last Connection',
    },
    {
      name: 'connection_active',
      label: 'Connection Active',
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
  applications: ['credential', 'virtual_hosts', 'daemons'],
  cronjobs: ['is_auto_generated'],
  daemons: ['process_count', 'is_auto_generated'],
  files: ['value', 'description'],
  networks: ['credential'],
  'network-rules': ['is_auto_generated'],
  servers: [
    'credential',
    'server_instance_type',
    'server_storage_size',
    'os_version_code',
    'max_parallel_actions',
    'status',
  ],
  services: ['description', 'is_auto_generated'],
  subnets: ['credential'],
  variables: ['variable_hidden', 'description'],
  'virtual-hosts': ['application'],
} as const satisfies {
  [
    label in SchemaSupportedResourceTypes
  ]?: (keyof typeof resourceDataToDetails)[]
}

/**
 * Resource fields used to know which fields should be rendered on details page
 *
 * Merges RESOURCE_SCHEMAS & RESOURCE_DETAILS_EXTRA_FIELDS
 */
const RESOURCE_FIELDS = Object.entries(RESOURCE_SCHEMAS).reduce(
  (resourceDetailsSection, [resourceTypePlural, fields]) => ({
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

export { RESOURCE_FIELDS, RESOURCE_SCHEMAS }
