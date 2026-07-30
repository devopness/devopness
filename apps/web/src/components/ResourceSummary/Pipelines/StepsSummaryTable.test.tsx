import type { ReactNode } from 'react'
import { useMediaQuery } from '@mui/material'
import { render, screen } from 'tests-utils/custom-render'

import { PipelineSteps } from './StepsSummaryTable'

const mockedUsePipeline = jest.fn()
const mockedUseStaticResourceType = jest.fn()
const mockedUsePipelineStep = jest.fn()
const mockedUseNotifications = jest.fn()

jest.mock('@mui/material', () => ({
  ...jest.requireActual('@mui/material'),
  useMediaQuery: jest.fn(),
}))

jest.mock('src/common/TableWrapper', () => ({
  __esModule: true,
  default: ({ children }: { children: ReactNode }) => <>{children}</>,
}))

jest.mock('src/components/NavigationLink', () => ({
  __esModule: true,
  default: ({ to, children }: { to: string; children: ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}))

jest.mock('src/components/ResourcesSummary/utils', () => ({
  ResourceName: ({ name }: { name: string }) => <span>{name}</span>,
}))

jest.mock('src/components/Table/TableRowDragDrop', () => {
  return {
    __esModule: true,
    default: ({
      columns,
      data,
    }: {
      columns: Array<{
        Header: ReactNode
        Cell?: (props: {
          row: {
            original: Record<string, unknown>
            index: number
          }
        }) => ReactNode
      }>
      data: Array<Record<string, unknown>>
    }) => (
      <table>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={index}>
                {(() => {
                  const header = column.Header as ReactNode | (() => ReactNode)

                  return typeof header === 'function' ? header() : header
                })()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={String((row as { id?: number }).id ?? rowIndex)}>
              {columns.map((column, columnIndex) => (
                <td key={columnIndex}>
                  {column.Cell
                    ? column.Cell({
                        row: {
                          original: row,
                          index: rowIndex,
                        },
                      })
                    : null}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    ),
  }
})

jest.mock('src/services/hooks/pipeline', () => ({
  __esModule: true,
  default: (...args: unknown[]) => mockedUsePipeline(...args),
  usePipeline: (...args: unknown[]) => mockedUsePipeline(...args),
}))

jest.mock('src/services/hooks/pipelineSteps', () => ({
  __esModule: true,
  usePipelineStep: (...args: unknown[]) => mockedUsePipelineStep(...args),
}))

jest.mock('@hooks/static', () => ({
  __esModule: true,
  useStaticResourceType: (...args: unknown[]) =>
    mockedUseStaticResourceType(...args),
}))

jest.mock('src/hooks/notification', () => ({
  __esModule: true,
  useNotifications: () => mockedUseNotifications(),
}))

describe('PipelineSteps', () => {
  beforeEach(() => {
    window.history.pushState(
      {},
      '',
      '/projects/2/environments/4/applications/991/pipelines/66449'
    )
    ;(useMediaQuery as jest.Mock).mockReturnValue(false)

    mockedUsePipeline.mockReturnValue({
      isLoading: false,
      data: {
        steps: [
          {
            id: 101,
            name: 'Custom step',
            command: 'echo custom',
            updated_at: '2026-07-29T09:58:24Z',
            is_auto_generated: 0,
            trigger_order: 1,
          },
          {
            id: 102,
            name: 'Default step',
            command: 'echo default',
            updated_at: '2026-07-29T09:58:24Z',
            is_auto_generated: 1,
            trigger_order: 2,
          },
        ],
      },
      mutate: jest.fn(),
    })

    mockedUseStaticResourceType.mockReturnValue({
      isLoading: false,
      data: {
        supported_operations: [
          {
            operation: 'deploy',
            pipeline_settings: {
              is_user_managed: true,
            },
          },
        ],
      },
    })

    mockedUsePipelineStep.mockReturnValue({
      update: jest.fn(),
    })

    mockedUseNotifications.mockReturnValue({
      notifyError: jest.fn(),
    })
  })

  it('renders edit and remove actions for custom pipeline steps', async () => {
    render(<PipelineSteps />)

    const editButton = await screen.findByText('edit')
    const removeButton = screen.getByText('remove')

    expect(editButton.closest('a')).toHaveAttribute(
      'href',
      '/projects/2/environments/4/applications/991/pipelines/66449/steps/101/edit?return-to-pipeline-steps=1'
    )
    expect(removeButton.closest('a')).toHaveAttribute(
      'href',
      '/projects/2/environments/4/applications/991/pipelines/66449/steps/101/remove'
    )
  })
})
