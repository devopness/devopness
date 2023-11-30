import React from 'react'

import path from 'path'
import useSWR from 'swr'
import { renderWithRouter, screen } from 'tests-utils/custom-render'

import ConfigFileDetails from '.'
import devopnessApi from 'src/services/devopness/api'
jest.mock('src/services/devopness/api')
jest.mock('swr')

const useSWRMock = useSWR as jest.MockedFunction<typeof useSWR>
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

describe('Configuration File details', () => {
  const setupSut = () => {
    const baseConfigFileProps = {
      projectId: '1',
      configFileId: '1',
      environmentId: '1',
      resourceId: '1',
      resourceType: 'applications',
    } as const

    const renderMethods = renderWithRouter(<ConfigFileDetails />)

    renderMethods.history.navigate(
      path.join(
        'projects',
        baseConfigFileProps.projectId,
        'environments',
        baseConfigFileProps.environmentId,
        baseConfigFileProps.resourceType,
        baseConfigFileProps.resourceId,
        'files',
        baseConfigFileProps.configFileId
      )
    )

    return {
      ...renderMethods,
    }
  }

  it('should be able to correctly render "Loading" in "Configuration File" details page', () => {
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

  it('should be able to correctly render "Details" in "Configuration File" details page', () => {
    useSWRMock.mockReturnValue({
      isValidating: false,
      mutate: jest.fn(),
      error: undefined,
      data: {
        data: {
          id: 1,
          key: 'Configuration File key',
          value: 'Configuration File value',
          resource_type: 'Application',
          created_at: '08-05-2022 14:34:22',
          created_by_user: { name: 'john doe' },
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
          key: 'Configuration File key',
          value: 'Configuration File value',
          resource_type: 'Application',
          created_at: '08-05-2022 14:34:22',
          created_by_user: { name: 'john doe' },
          updated_at: '10-22-2022 20:16:15',
          target: 'resource-config-file',
          type: 'file',
          description: null,
          hidden: false,
        },
      },
    })

    setupSut()

    const configFileHeader = screen.getByText(/^configuration file$/i)
    const configFileKeyLabel = screen.getByText(/^key:$/i)
    const configFileKeyValue = screen.getByText(/^configuration file key$/i)
    const configFileResourceTypeLabel = screen.getByText(/^value:$/i)
    const configFileResourceTypeValue = screen.getByText(
      /^configuration file value$/i
    )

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

    expect(configFileHeader).toBeInTheDocument()
    expect(configFileKeyLabel).toBeInTheDocument()
    expect(configFileKeyValue).toBeInTheDocument()
    expect(configFileResourceTypeLabel).toBeInTheDocument()
    expect(configFileResourceTypeValue).toBeInTheDocument()

    expect(detailsHeader).toBeInTheDocument()
    expect(detailsUpdatedAtLabel).toBeInTheDocument()
    expect(detailsUpdatedAtValue).toBeInTheDocument()
    expect(detailsCreatedAtLabel).toBeInTheDocument()
    expect(detailsCreatedAtValue).toBeInTheDocument()
    expect(detailsCreatedByLabel).toBeInTheDocument()
    expect(detailsCreatedByValue).toBeInTheDocument()
  })
})
