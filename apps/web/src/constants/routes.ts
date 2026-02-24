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
    actions: {
      summary: [
        joinPaths([
          'actions',
        ]),
        joinPaths([
          ':resourceType',
          'actions',
        ]),
        joinPaths([
          baseResourceTypePath,
          'actions',
        ]),
        joinPaths([
          baseResourceTypePath,
          'actions',
          'targets',
        ]),
        joinPaths([
          baseResourceTypePath,
          'pipelines',
          ':pipelineId',
          'actions',
        ]),
        joinPaths([
          baseResourceTypePath,
          ':subResourceType',
          'actions',
        ]),
        joinPaths([
          baseResourceTypePath,
          baseSubResourceTypePath,
          'actions',
        ]),
      ],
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
