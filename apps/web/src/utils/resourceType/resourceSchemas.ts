import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'
import type {
  DevopnessResourceTypePlural,
  ResourceTypePlural,
} from 'src/constants/resourceTypes'

type SchemaSupportedResourceTypes =
  | ResourceTypePlural
  | Exclude<
      DevopnessResourceTypePlural,
      'actions' | 'targets' | 'steps' | 'linked-resources'
    >
/**
 * Resource schemas used to know which columns should be rendered
 * To render a nem column to a resource type, it's necessary to add a new entry in this object
 */
const RESOURCE_SCHEMAS = {
  projects: [],
  environments: [],
  teams: [],
  'ssl-certificates': [],
  applications: [
    { name: 'name' },
    { name: 'stack' },
    { name: 'repository' },
    { name: 'current_version' },
  ],
  pipelines: [
    { name: 'name' },
    { name: 'operation_type' },
    { name: 'updated_at' },
  ],
  variables: [
    { name: 'key' },
    { name: 'value' },
    { name: 'target' },
    { name: 'created_at' },
  ],
  files: [
    { name: 'name' },
    { name: 'created_at' },
  ],
  servers: [
    { name: 'hostname' },
    { name: 'provider' },
    { name: 'ip_address' },
  ],
  'network-rules': [
    { name: 'name' },
    { name: 'cidr_block', header: 'cidr block / ip range' },
    { name: 'port' },
    { name: 'protocol' },
    { name: 'direction' },
  ],
  cronjobs: [
    { name: 'name' },
    { name: 'command' },
    { name: 'frequency' },
    { name: 'run_as_user' },
  ],
  'ssh-keys': [
    { name: 'name' },
    { name: 'fingerprint' },
  ],
  daemons: [
    { name: 'name' },
    { name: 'command' },
    { name: 'run_as_user' },
  ],
  services: [
    { name: 'name' },
    { name: 'version' },
  ],
  networks: [
    { name: 'name' },
    { name: 'provider' },
    { name: 'region' },
    { name: 'cidr_block', header: 'cidr block / ip range' },
  ],
  subnets: [
    { name: 'name' },
    { name: 'region_zone', header: 'region / zone' },
    { name: 'cidr_block', header: 'cidr block / ip range' },
    { name: 'type' },
  ],
  roles: [
    { name: 'name' },
    { name: 'description' },
  ],
  members: [
    { name: 'name' },
    { name: 'email' },
  ],
  'cloud-providers': [
    { name: 'name' },
    { name: 'provider' },
  ],
  'source-providers': [
    { name: 'name' },
    { name: 'provider' },
  ],
  invitations: [
    { name: 'email' },
    { name: 'created_at' },
    { name: 'status' },
  ],
  'user-team-invitations': [
    { name: 'project_name' },
    { name: 'team_name' },
    { name: 'created_at' },
    { name: 'status' },
  ],
  'team-memberships': [
    { name: 'team_name' },
    { name: 'role' },
  ],
  'virtual-hosts': [
    { name: 'name' },
    { name: 'type' },
    { name: 'root_directory' },
    { name: 'forward_server_address', header: 'application listening address' },
  ],
} satisfies {
  [label in SchemaSupportedResourceTypes]: NonNullable<
    ResourceSummaryTableProps['schema']
  >
}

export { RESOURCE_SCHEMAS }
