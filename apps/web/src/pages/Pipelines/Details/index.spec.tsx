import '@testing-library/jest-dom'
import React from 'react'

import { render, screen } from '@testing-library/react'
import useSWR from 'swr'

import PipelineDetails from '.'
import devopnessApi from 'src/services/devopness/api'

jest.mock('src/services/devopness/api')
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

describe('Team member details', () => {
  it('should be able to correctly render "Loading" in "Pipeline" details page', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: undefined,
    })

    render(<PipelineDetails pipelineId="1" />)

    const loading = screen.getByLabelText(/loading/i)

    expect(loading).toBeInTheDocument()
  })

  it('should be able to correctly render "Details" in "Pipeline" details page', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          name: 'Pipeline Name',
          resource_type: 'Application',
          created_by_user: {
            id: 1,
            name: 'John Doe',
          },
          created_at: '08-05-2022 14:34:22',
          updated_at: '10-22-2022 20:16:15',
        },
      },
    })
    devopnessApiMock.pipelines.getPipeline.mockReturnValue({
      status: 200,
      data: {
        data: {
          id: 1,
          name: 'Pipeline Name',
          resource_type: 'Application',
          created_by_user: {
            id: 1,
            name: 'John Doe',
          },
          created_at: '08-05-2022 14:34:22',
          updated_at: '10-22-2022 20:16:15',
        },
      },
    })

    render(<PipelineDetails pipelineId="1" />)

    const pipelineHeader = screen.getByText(/^pipeline$/i)
    const pipelineNameLabel = screen.getByText(/^name:$/i)
    const pipelineNameValue = screen.getByText(/^pipeline name$/i)
    const pipelineResourceTypeLabel = screen.getByText(/^resource:$/i)
    const pipelineResourceTypeValue = screen.getByText(/^application$/i)

    const detailsHeader = screen.getByText(/^details$/i)
    const detailsUpdatedAtLabel = screen.getByText(/^Last updated:$/i)
    const detailsUpdatedAtValue = screen.getByText(
      /^october 22, 2022, 20:16:15$/i
    )
    const detailsCreatedAtLabel = screen.getByText(/^created at:$/i)
    const detailsCreatedAtValue = screen.getByText(
      /^august 05, 2022, 14:34:22$/i
    )
    const detailsCreatedByLabel = screen.getByText(/^created by:$/i)
    const detailsCreatedByValue = screen.getByText(/^john doe$/i)

    expect(pipelineHeader).toBeInTheDocument()
    expect(pipelineNameLabel).toBeInTheDocument()
    expect(pipelineNameValue).toBeInTheDocument()
    expect(pipelineResourceTypeLabel).toBeInTheDocument()
    expect(pipelineResourceTypeValue).toBeInTheDocument()

    expect(detailsHeader).toBeInTheDocument()
    expect(detailsUpdatedAtLabel).toBeInTheDocument()
    expect(detailsUpdatedAtValue).toBeInTheDocument()
    expect(detailsCreatedAtLabel).toBeInTheDocument()
    expect(detailsCreatedAtValue).toBeInTheDocument()
    expect(detailsCreatedByLabel).toBeInTheDocument()
    expect(detailsCreatedByValue).toBeInTheDocument()
  })
})
