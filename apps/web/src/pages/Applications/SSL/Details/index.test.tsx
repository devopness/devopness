import '@testing-library/jest-dom'
import React from 'react'

import {
  Environment,
  SslCertificate,
  SslCertificateIssuer,
  SslCertificateValidationLevel,
} from '@devopness/sdk-js/dist/api/generated/models'
import { render, screen, waitFor } from '@testing-library/react'

import SSLCertificateDetails from '.'
import devopnessApi from 'src/services/devopness/api'

jest.mock('src/services/devopness/api')

const navigateMock = jest.fn()
const devopnessApiMock = devopnessApi as jest.MockedFunction<any>

type SetupMocksParams = {
  sslCertificateData: Partial<SslCertificate> | []
  environmentsData: Partial<Environment> | []
  isLoading?: boolean
}

const sslCertificateDataMock: Partial<SslCertificate> = {
  name: 'devopness.com',
  issuer: SslCertificateIssuer.LetsEncrypt,
  validation_level: SslCertificateValidationLevel.DV,
  active: true,
  expires_at: '2021-09-01T00:00:00.000Z',
  last_renewed_at: '2021-09-01T00:00:00.000Z',
  updated_at: '2021-09-01T00:00:00.000Z',
  created_at: '2021-09-01T00:00:00.000Z',
  created_by_user: {
    id: 1,
    name: 'John Doe',
    email: 'teste@gmail.com',
  },
}
const environmentsDataMock: Partial<Environment> = {
  current_user_permissions: ['application:read'],
}

const setupMocksSDK = ({
  sslCertificateData,
  environmentsData,
}: SetupMocksParams) => {
  devopnessApiMock.sslCertificates.getSslCertificate.mockReturnValue({
    status: 200,
    data: sslCertificateData,
  })

  devopnessApiMock.environments.getEnvironment.mockReturnValue({
    status: 200,
    data: environmentsData,
  })
}

const setupMockUseEnvironment = ({
  environmentsData,
  isLoading = false,
}: Pick<SetupMocksParams, 'environmentsData' | 'isLoading'>) => {
  const useEnvironmentMock = jest.spyOn(
    require('src/services/hooks/environment'),
    'default'
  )

  useEnvironmentMock.mockImplementation(() => ({
    data: environmentsData,
    isLoading,
  }))

  return useEnvironmentMock
}

const setupMockUseSslCertificate = ({
  sslCertificateData,
  isLoading = false,
}: Pick<SetupMocksParams, 'sslCertificateData' | 'isLoading'>) => {
  const useSslCertificateMock = jest.spyOn(
    require('src/services/hooks/sslCertificate/sslCertificate'),
    'useSslCertificate'
  )

  useSslCertificateMock.mockImplementation(() => ({
    data: sslCertificateData,
    isLoading,
  }))

  return useSslCertificateMock
}

describe('SSL Certificate Details', () => {
  beforeEach(() => {
    setupMockUseEnvironment({
      environmentsData: environmentsDataMock,
      isLoading: true,
    }).mockRestore()
    setupMockUseSslCertificate({
      sslCertificateData: sslCertificateDataMock,
      isLoading: true,
    }).mockRestore()
  })

  it("should be able to correctly render 'Loading' in 'SSL Certificate' details page", () => {
    setupMockUseEnvironment({
      environmentsData: environmentsDataMock,
      isLoading: true,
    })
    setupMockUseSslCertificate({
      sslCertificateData: sslCertificateDataMock,
      isLoading: true,
    })

    render(
      <SSLCertificateDetails
        sslCertificateId="1"
        navigate={navigateMock}
        environmentId="1"
      />
    )

    const loading = screen.getByLabelText(/loading/i)
    expect(loading).toBeInTheDocument()

    expect(navigateMock).toBeCalledTimes(0)
  })

  it('should be able to redirect Application page if SSL not found', async () => {
    setupMockUseEnvironment({
      environmentsData: environmentsDataMock,
      isLoading: false,
    })
    setupMockUseSslCertificate({
      sslCertificateData: [],
      isLoading: false,
    })

    render(
      <SSLCertificateDetails
        sslCertificateId="1"
        navigate={navigateMock}
        environmentId="1"
      />
    )

    const loading = screen.queryByLabelText(/loading/i)
    expect(loading).toBeNull()

    expect(navigateMock).toBeCalledTimes(1)
  })

  it('should be able to redirect Application page if user has no permission', async () => {
    setupMockUseEnvironment({
      environmentsData: {
        current_user_permissions: [],
      },
      isLoading: false,
    })
    setupMockUseSslCertificate({
      sslCertificateData: sslCertificateDataMock,
      isLoading: false,
    })

    render(
      <SSLCertificateDetails
        sslCertificateId="1"
        navigate={navigateMock}
        environmentId="1"
      />
    )

    const loading = screen.queryByLabelText(/loading/i)
    expect(loading).toBeNull()

    expect(navigateMock).toBeCalledTimes(1)
  })

  it('should be able to correctly render SSL Details Info', async () => {
    setupMocksSDK({
      sslCertificateData: sslCertificateDataMock,
      environmentsData: environmentsDataMock,
    })

    render(
      <SSLCertificateDetails
        sslCertificateId="1"
        environmentId="1"
        navigate={navigateMock}
      />
    )

    await waitFor(() => {
      const domain = screen.getByText(/devopness.com/i)
      expect(domain).toBeInTheDocument()

      const issuer = screen.getByText(/lets-encrypt/i)
      expect(issuer).toBeInTheDocument()

      const validationLevel = screen.getByText(/DV/i)
      expect(validationLevel).toBeInTheDocument()

      const status = screen.getByText(/Active/i)
      expect(status).toBeInTheDocument()

      const allDate = screen.getAllByText(/September 01, 2021, 00:00:00/i)
      expect(allDate).toHaveLength(4)

      const createdByUser = screen.getByText(/John Doe/i)
      expect(createdByUser).toBeInTheDocument()

      expect(navigateMock).toBeCalledTimes(0)
    })
  })
})
