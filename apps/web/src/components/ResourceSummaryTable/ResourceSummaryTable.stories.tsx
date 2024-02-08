import { SdkModels } from '@devopness/sdk-js'
import type { Meta, StoryObj } from '@storybook/react'

import { ResourceSummaryTable } from './'
import { RESOURCE_SCHEMAS } from './constants'

const Default: StoryObj<Parameters<typeof ResourceSummaryTable>[0]> = {}

export { Default }

// eslint-disable-next-line import/no-default-export
export default {
  title: 'Resource/SummaryTable',
  component: ResourceSummaryTable,
  argTypes: {
    resourceType: {
      type: 'select',
      options: Object.keys(RESOURCE_SCHEMAS),
    },
  },
  args: {
    data: [
      {
        id: 2,
        name: 'Name',
        programming_language: 'nodejs',
        framework: 'none',
        key: 'variable name',
        value: 'variable value',
        target: 'variable target',
        operation: 'pipeline operation',
        created_at: '2021-09-01T00:00:00.000Z',
        updated_at: '2021-09-01T00:00:00.000Z',
        last_deployments: {
          live: {
            id: 3,
            type: SdkModels.ActionType.Deploy,
            type_human_readable: 'Deploy',
            status: SdkModels.ActionStatus.Completed,
            status_human_readable: 'Completed',
            url_web_permalink: '',
            action_data: {
              release_name: 'release_name',
              commit: {
                hash: 'f414c5ca2bcf8660dc99a7ffe9264d289e5577fc',
                url: 'https://gitlab.com/owner/repo/-/commit/f414c5ca2bcf8660dc99a7ffe9264d289e5577fc',
                message: 'This is a commit message',
                repository: 'owner/repo',
                clone_url: 'https://gitlab.com/owner/repo.git',
                author_name: 'owner',
                author_email: 'owner@owner.com',
                committed_at: '2021-09-01T00:00:00.000Z',
                download_url: 'https://gitlab.com/owner/repo.git',
              },
              deployment: {
                type: SdkModels.DeploymentType.Deploy,
                repository: 'owner/repo',
                source_ref: 'f414c5ca2bcf8660dc99a7ffe9264d289e5577fc',
                source_type: SdkModels.SourceType.Commit,
                pipeline_id: 8,
                provider_id: 9,
                provider_name: 'gitlab',
              },
            },
            triggered_from: {
              name: 'John Doe',
              email: 'john@doe.com',
              origin: 'http://origin',
              hook_id: 5,
              user_id: 6,
              ip_address: '1.2.3.4.5.6',
              trigger_type: SdkModels.ActionTriggerType.Hook,
              hook_request_id: 7,
            },
            resource: {
              id: 4,
              type: SdkModels.ResourceType.Application,
              type_human_readable: 'Application',
            },
            started_at: '2021-09-01T00:00:00.000Z',
            completed_at: '2021-09-01T00:00:00.000Z',
            created_at: '2021-09-01T00:00:00.000Z',
            updated_at: '2021-09-01T00:00:00.000Z',
          },
        },
        operation_human_readable: 'pipeline operation human readable',
        repository: 'owner/repo',
        source_provider: {
          id: 9,
          user_id: 6,
          provider_user_nickname: 'owner',
          provider: SdkModels.SourceProviderName.Gitlab,
          provider_human_readable:
            SdkModels.SourceProviderDisplayableName.GitLab,
          token_expires_at: '2021-09-01T00:00:00.000Z',
          created_at: '2021-09-01T00:00:00.000Z',
          updated_at: '2021-09-01T00:00:00.000Z',
        },
      },
    ],
    resourceType: 'application',
    basePath: 'basePath',
    navigateCallback: (action, rowData) => {
      alert(
        `Navigate attempt to ${action}, rowData: ${JSON.stringify(rowData)}`
      )
    },
    schema: undefined,
    isLoading: false,
    pageCount: 2,
    pagination: {
      disableAllActions: false,
      disableNextActions: false,
      disablePreviousActions: false,
      firstPaginateAction: () => alert('Pagination:First clicked'),
      previousPaginateAction: () => alert('Pagination:Previous clicked'),
      nextPaginateAction: () => alert('Pagination:Next clicked'),
      lastPaginateAction: () => alert('Pagination:Last clicked'),
    },
    columnSort: [
      'name',
      'stack',
      'repository',
      'last_deployments',
      'actions',
    ],
  } satisfies Partial<
    React.ComponentPropsWithoutRef<typeof ResourceSummaryTable>
  >,
  parameters: {
    controls: {
      sort: 'requiredFirst',
      exclude: [
        'navigateCallback',
      ],
      expanded: true,
    },
  },
} as Meta<typeof ResourceSummaryTable>
