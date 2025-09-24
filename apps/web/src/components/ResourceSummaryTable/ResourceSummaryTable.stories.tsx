import React from 'react'

import { Tooltip } from '@devopness/ui-react'
import type { Meta, StoryObj } from '@storybook/react'

import { ResourceSummaryTable } from './'
import NavigationLink from 'src/components/NavigationLink'
import { SourceAndHash } from 'src/components/SourceAndHash'
import CellWrapper from 'src/components/Table/CellWrapper'
import iconLoader from 'src/helpers/iconLoader'
import { formatDateTime } from 'src/utils/timeFormatters'

const Default: StoryObj<Parameters<typeof ResourceSummaryTable>[0]> = {}

export { Default }

// eslint-disable-next-line import/no-default-export
export default {
  title: 'Resource/SummaryTable',
  component: ResourceSummaryTable,
  args: {
    data: [
      {
        id: 2,
        projectId: 2,
        name: 'Name',
        stack: (
          <CellWrapper
            icon="nodejs"
            value={
              <Tooltip
                title="nodejs/none"
                enableOnlyWithEllipsisPoints
              >
                "nodejs/none"
              </Tooltip>
            }
          />
        ),
        key: 'variable name',
        value: 'variable value',
        target: 'variable target',
        operation_type: 'pipeline operation',
        created_at: '2021-09-01T00:00:00.000Z',
        updated_at: '2021-09-01T00:00:00.000Z',
        current_version: (
          <SourceAndHash
            commit={{
              hash: 'f414c5ca2bcf8660dc99a7ffe9264d289e5577fc',
              url: 'https://gitlab.com/owner/repo/-/commit/f414c5ca2bcf8660dc99a7ffe9264d289e5577fc',
              message: 'This is a commit message',
            }}
            deployment={{
              source_ref: 'f414c5ca2bcf8660dc99a7ffe9264d289e5577fc',
              source_type: 'commit',
            }}
            tooltipOptions={{
              title: `Deployed at: ${formatDateTime(
                '2021-09-01T00:00:00.000Z'
              )}`,
            }}
            maxDisplayCharacters={8}
          />
        ),
        repository: (
          <CellWrapper
            icon="github"
            value={
              <Tooltip
                title={'owner/repo'}
                enableOnlyWithEllipsisPoints
              >
                <NavigationLink
                  target="_blank"
                  style={{
                    wordBreak: 'break-all',
                  }}
                  isExternalUrl
                  to="https://github.com/owner/repo"
                >
                  "owner/repo"
                </NavigationLink>
              </Tooltip>
            }
          />
        ),
        provider: (
          <CellWrapper value="DigitalOcean">
            {iconLoader('digitalocean')}
          </CellWrapper>
        ),
      },
    ],
    navigateCallback: (action, rowData) => {
      alert(
        `Navigate attempt to ${action}, rowData: ${JSON.stringify(rowData)}`
      )
    },
    schema: [
      {
        name: 'name',
      },
      {
        name: 'stack',
      },
      {
        name: 'key',
      },
      {
        name: 'value',
      },
      {
        name: 'operation_type',
      },
      {
        name: 'created_at',
      },
      {
        name: 'updated_at',
      },
      {
        name: 'current_version',
      },
      {
        name: 'repository',
      },
      {
        name: 'provider',
      },
    ],
    actions: {
      link: true,
      accept: true,
      deploy: true,
      remove: true,
    },
    resourceTypeHumanReadable: 'SSH Key',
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
