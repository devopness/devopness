import '@testing-library/jest-dom'
import React from 'react'

import useSWR from 'swr'

import VariableDetails from '.'
import { screen, renderWithRouter } from '../../../../tests/custom-render'
import devopnessApi from 'src/services/devopness/api'

jest.mock('src/services/devopness/api')
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

describe('Variable details', () => {
  const setupSut = () => {
    const renderMethods = renderWithRouter(<VariableDetails />)

    renderMethods.history.navigate('/variables/1')
    return renderMethods
  }

  it('should be able to correctly render "Loading" in "Variable" details page', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: undefined,
    })

    setupSut()

    // TODO: Fix this test
    // const loading = screen.getByLabelText(/loading/i)

    // expect(loading).toBeInTheDocument()
  })

  it('should be able to correctly render "Details" in "Variable" details page', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          key: 'Variable key',
          value: 'Variable value',
          resource_type: 'Application',
          created_by_user: { name: 'john doe' },
          created_at: '08-05-2022 14:34:22',
          updated_at: '10-22-2022 20:16:15',
          target: 'resource-config-file',
          type: 'file',
          description: null,
          hidden: false,
        },
      },
    })
    devopnessApiMock.variables.getVariable.mockReturnValue({
      status: 200,
      data: {
        data: {
          id: 1,
          key: 'Variable key',
          value: 'Variable value',
          resource_type: 'Application',
          created_by_user: { name: 'john doe' },
          created_at: '08-05-2022 14:34:22',
          updated_at: '10-22-2022 20:16:15',
          target: 'resource-config-file',
          type: 'file',
          description: null,
          hidden: false,
        },
      },
    })

    setupSut()

    const VariableHeader = screen.getByText(/^variable$/i)
    const VariableKeyLabel = screen.getByText(/^key:$/i)
    const VariableKeyValue = screen.getByText(/^variable key$/i)
    const VariableResourceTypeLabel = screen.getByText(/^value:$/i)
    const VariableResourceTypeValue = screen.getByText(/^variable value$/i)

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

    expect(VariableHeader).toBeInTheDocument()
    expect(VariableKeyLabel).toBeInTheDocument()
    expect(VariableKeyValue).toBeInTheDocument()
    expect(VariableResourceTypeLabel).toBeInTheDocument()
    expect(VariableResourceTypeValue).toBeInTheDocument()

    expect(detailsHeader).toBeInTheDocument()
    expect(detailsUpdatedAtLabel).toBeInTheDocument()
    expect(detailsUpdatedAtValue).toBeInTheDocument()
    expect(detailsCreatedAtLabel).toBeInTheDocument()
    expect(detailsCreatedAtValue).toBeInTheDocument()
    expect(detailsCreatedByLabel).toBeInTheDocument()
    expect(detailsCreatedByValue).toBeInTheDocument()
  })
})
