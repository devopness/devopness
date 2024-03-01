import type { ResourceSummaryTableProps } from 'src/components/ResourceSummaryTable/types'

/**
 * Resource schemas used to know which columns should be rendered
 * To render a nem column to a resource type, it's necessary to add a new entry in this object
 */
const RESOURCE_SCHEMAS = {
  projects: {},
  environments: {},
  teams: {},
  'ssl-certificates': {},
  applications: {
    name: true,
    stack: true,
    repository: true,
    current_version: true,
    actions: { deploy: true },
  },
  pipelines: {
    name: true,
    operation_type: true,
    updated_at: true,
    actions: {
      manage: true,
      deploy: true,
      remove: true,
    },
  },
  variables: {
    target: true,
    key: true,
    value: true,
    created_at: true,
    actions: {
      manage: true,
      deploy: true,
      remove: true,
    },
  },
  files: {
    key: true,
    created_at: true,
    actions: {
      manage: true,
      deploy: true,
      remove: true,
    },
  },
  servers: {
    hostname: true,
    provider: true,
    ip_address: true,
    actions: {
      deploy: true,
    },
  },
  'network-rules': {
    name: true,
    port: true,
    cidr_block: true,
    protocol: true,
    direction: true,
    actions: {
      deploy: true,
    },
  },
  cronjobs: {
    name: true,
    command: true,
    frequency: true,
    run_as_user: true,
    actions: {
      deploy: true,
    },
  },
  'ssh-keys': {
    name: true,
    fingerprint: true,
    actions: {
      deploy: true,
    },
  },
  daemons: {
    name: true,
    command: true,
    run_as_user: true,
    actions: {
      deploy: true,
    },
  },
  services: {
    name: true,
    version: true,
    actions: {
      deploy: true,
    },
  },
  networks: {
    name: true,
    provider: true,
    region: true,
    cidr_block: true,
    actions: {
      deploy: false,
    },
  },
  subnets: {
    name: true,
    type: true,
    region_zone: true,
    cidr_block: true,
    actions: {
      deploy: false,
    },
  },
  roles: {
    name: true,
    description: true,
  },
  members: {
    name: true,
    email: true,
  },
  'cloud-providers': {
    name: true,
    provider: true,
  },
  'source-providers': {
    name: true,
    provider: true,
  },
  invitations: {
    email: true,
    created_at: true,
    status: true,
  },
  'user-team-invitations': {
    project_name: true,
    team_name: true,
    created_at: true,
    status: true,
    actions: {
      accept: true,
    },
  },
  'team-memberships': {
    team_name: true,
    role: true,
    actions: {
      remove: true,
    },
  },
} satisfies {
  [label in string]: NonNullable<ResourceSummaryTableProps['schema']>
}

export { RESOURCE_SCHEMAS }
