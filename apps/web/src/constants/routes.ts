/**
 * Legacy route constants for the Reach Router routing system.
 *
 * This file provides:
 * - `Params`: Union type of all route parameter names, used by `joinPaths` and `useResourceList`
 * - `RouteParams`: Object type mapping param names to optional strings, used by legacy components
 *   (breadcrumbs, PrivatePage, routes context, resource detail/summary pages)
 * - `paths`: Path pattern arrays consumed by the legacy Reach Router in `Router/index.js` and
 *   by `useBreadcrumbGeneration` to register catch-all route patterns with parameterized segments
 *   like `:resourceType/:resourceId`
 *
 * The `paths` object builds Reach Router path strings using `joinPaths` with colon-prefixed
 * parameter placeholders (e.g., `:projectId`, `:resourceType`). These are iterated in
 * `Router/index.js` to dynamically register `<RouteWrapper>` components for each pattern.
 *
 * TODO: Remove this file once all routes are migrated from Reach Router to TanStack Router.
 * TanStack Router uses file-based routing with `$param` syntax and typed `parseParams`,
 * so these path constants and param types become unnecessary. Consumers to migrate:
 * - `Router/index.js` — stop using `paths` (remove legacy route registrations)
 * - `useBreadcrumbGeneration` — stop using `paths` (breadcrumbs already have their own config)
 * - Components using `RouteParams` — switch to TanStack `useParams({ from: '...' })` typed params
 * - `joinPaths` utility — evaluate if still needed once Reach Router is fully removed
 */
import { joinPaths } from 'src/utils/joinPaths'

type Params =
  | 'actionId'
  | 'applicationId'
  | 'childSubResourceId'
  | 'childSubResourceType'
  | 'collection'
  | 'collectionId'
  | 'configFileId'
  | 'credentialId'
  | 'cronJobId'
  | 'daemonId'
  | 'environmentId'
  | 'networkId'
  | 'networkRuleId'
  | 'operationName'
  | 'parentResourceId'
  | 'parentResourceType'
  | 'pipelineId'
  | 'pipelineStepId'
  | 'projectId'
  | 'resource'
  | 'resourceId'
  | 'resourceType'
  | 'resourceTypePlural'
  | 'resourceTypeToBeLinked'
  | 'roleId'
  | 'serverId'
  | 'serviceId'
  | 'sourceProviderId'
  | 'sshKeyId'
  | 'sslCertificateId'
  | 'subChildSubResourceId'
  | 'subChildSubResourceType'
  | 'subnetId'
  | 'subResourceId'
  | 'subResourceType'
  | 'teamId'
  | 'teamMemberId'
  | 'tokenId'
  | 'personalAccessTokenId'
  | 'invitationId'
  | 'variableId'
  | 'virtualHostId'
  | 'ownerSlug'

type RouteParams = {
  [param in Params]?: string
}

const baseResourceTypePath = joinPaths([
  ':resourceType',
  ':resourceId',
])

const baseParentResourceTypePath = joinPaths([
  ':parentResourceType',
  ':parentResourceId',
])

const baseSubResourceTypePath = joinPaths([
  ':subResourceType',
  ':subResourceId',
])

const paths = {
  profile: {
    personalTokens: {
      summary: [
        joinPaths([
          '/',
          'profile',
          'personal-access-tokens',
        ]),
        joinPaths([
          '/',
          'profile',
          'personal-access-tokens',
          ':personalAccessTokenId',
        ]),
      ],
    },
    resources: {
      summary: [
        joinPaths([
          'teams',
          ':resourceType',
        ]),
      ],
    },
    billing: {
      summary: [
        joinPaths([
          '/',
          'profile',
          'billing',
        ]),
      ],
    },
  },
  environments: {
    summary: {
      archived: joinPaths([
        ':resourceType',
        'archived',
      ]),
    },
    resources: {
      details: [
        baseResourceTypePath,
        joinPaths([
          baseParentResourceTypePath,
          baseResourceTypePath,
        ]),
        joinPaths([
          baseResourceTypePath,
          'pipelines',
          ':pipelineId',
        ]),
        joinPaths([
          baseResourceTypePath,
          baseSubResourceTypePath,
          'pipelines',
          ':pipelineId',
        ]),
        joinPaths([
          baseResourceTypePath,
          'pipelines',
          ':pipelineId',
          'steps',
          ':pipelineStepId',
        ]),
        joinPaths([
          baseResourceTypePath,
          baseSubResourceTypePath,
          'pipelines',
          ':pipelineId',
          'steps',
          ':pipelineStepId',
        ]),
      ],
      link: [
        joinPaths([
          baseResourceTypePath,
          'linked-resources',
          'link',
          ':resourceTypeToBeLinked',
        ]),
        joinPaths([
          'networks',
          ':networkId',
          baseSubResourceTypePath,
          'linked-resources',
          'link',
          ':resourceTypeToBeLinked',
        ]),
      ],
      unlink: [
        joinPaths([
          baseResourceTypePath,
          'linked-resources',
          baseParentResourceTypePath,
          'unlink',
        ]),
        joinPaths([
          'networks',
          ':networkId',
          baseResourceTypePath,
          'linked-resources',
          baseParentResourceTypePath,
          'unlink',
        ]),
      ],
      summary: [
        joinPaths([
          ':resourceType',
        ]),
      ],
    },
    pipelines: {
      run: [
        joinPaths([
          baseResourceTypePath,
          ':operationName',
        ]),
        joinPaths([
          baseResourceTypePath,
          baseSubResourceTypePath,
          ':operationName',
        ]),
      ],
      new: [
        joinPaths([
          baseResourceTypePath,
          'pipelines',
          'add',
        ]),
        joinPaths([
          baseResourceTypePath,
          baseSubResourceTypePath,
          'pipelines',
          'add',
        ]),
      ],
      edit: [
        joinPaths([
          baseResourceTypePath,
          'pipelines',
          ':pipelineId',
          'edit',
        ]),
        joinPaths([
          baseResourceTypePath,
          baseSubResourceTypePath,
          'pipelines',
          ':pipelineId',
          'edit',
        ]),
      ],
      steps: {
        new: [
          joinPaths([
            baseResourceTypePath,
            'pipelines',
            ':pipelineId',
            'steps',
            'add',
          ]),
          joinPaths([
            baseResourceTypePath,
            baseSubResourceTypePath,
            'pipelines',
            ':pipelineId',
            'steps',
            'add',
          ]),
        ],
        edit: [
          joinPaths([
            baseResourceTypePath,
            'pipelines',
            ':pipelineId',
            'steps',
            ':pipelineStepId',
            'edit',
          ]),
          joinPaths([
            baseResourceTypePath,
            baseSubResourceTypePath,
            'pipelines',
            ':pipelineId',
            'steps',
            ':pipelineStepId',
            'edit',
          ]),
        ],
      },
    },
    variables: {
      add: joinPaths([
        baseResourceTypePath,
        'variables',
        'add',
      ]),
      edit: joinPaths([
        baseResourceTypePath,
        'variables',
        ':variableId',
        'edit',
      ]),
    },
    files: {
      add: joinPaths([
        baseResourceTypePath,
        'files',
        'add',
      ]),
      edit: joinPaths([
        baseResourceTypePath,
        'files',
        ':configFileId',
        'edit',
      ]),
    },
    virtual_hosts: {
      add: joinPaths([
        'virtual-hosts',
        'add',
      ]),
      edit: joinPaths([
        'virtual-hosts',
        ':resourceId',
        'edit',
      ]),
    },
    applications: {
      deployments: joinPaths([
        'applications',
        ':applicationId',
        'deployments',
      ]),
    },
    credentials: {
      add: joinPaths([
        'credentials',
        'add',
      ]),
      edit: joinPaths([
        'credentials',
        ':credentialId',
        'edit',
      ]),
    },
    networks: {
      add: joinPaths([
        'networks',
        'add',
      ]),
      edit: joinPaths([
        'networks',
        ':resourceId',
        'edit',
      ]),
    },
    subnets: {
      add: joinPaths([
        'networks',
        ':networkId',
        'subnets',
        'add',
      ]),
    },
  },
} as const

export type { Params, RouteParams }
export { paths }
