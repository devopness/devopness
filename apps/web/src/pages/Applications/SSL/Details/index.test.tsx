import '@testing-library/jest-dom'
import React from 'react'

import { render, waitFor } from 'tests-utils/custom-render'
import { sslCertificateResponseMock } from 'tests-utils/msw/ssl-certificates/responseMocks'

import SSLCertificateDetails from '.'
import { DetailsItemTypes, formatValueByType } from 'src/components/ViewDetails'

const navigateMock = jest.fn()

describe.skip('SSL Certificate Details', () => {
  it("should be able to correctly render 'Loading' in 'SSL Certificate' details page", async () => {
    const { getByLabelText } = render(
      <SSLCertificateDetails
        sslCertificateId="1"
        navigate={navigateMock}
        environmentId="1"
      />
    )
    await waitFor(() => {
      const loading = getByLabelText(/loading/i)
      expect(loading).toBeInTheDocument()
    })

    expect(navigateMock).toBeCalledTimes(0)
  })

  it('should be able to redirect Application page if SSL not found', async () => {
    const { queryByLabelText } = render(
      <SSLCertificateDetails
        sslCertificateId="10"
        navigate={navigateMock}
        environmentId="1"
      />
    )

    await waitFor(() => {
      const loading = queryByLabelText(/loading/i)
      expect(loading).toBeNull()
    })

    expect(navigateMock).toBeCalledTimes(1)
  })

  it('should be able to redirect Application page if user has no permission', async () => {
    const { queryByLabelText } = render(
      <SSLCertificateDetails
        sslCertificateId="1"
        navigate={navigateMock}
        environmentId="2"
      />
    )

    await waitFor(() => {
      const loading = queryByLabelText(/loading/i)
      expect(loading).toBeNull()
    })

    expect(navigateMock).toBeCalledTimes(1)
  })

  it('should be able to correctly render SSL Details Info', async () => {
    const { getByText, getAllByText } = render(
      <SSLCertificateDetails
        sslCertificateId="1"
        environmentId="1"
        navigate={navigateMock}
      />
    )

    await waitFor(() => {
      const domain = getByText(sslCertificateResponseMock.name)
      expect(domain).toBeInTheDocument()

      const issuer = getByText(sslCertificateResponseMock.issuer)
      expect(issuer).toBeInTheDocument()

      const validationLevel = getByText(
        sslCertificateResponseMock.validation_level
      )
      expect(validationLevel).toBeInTheDocument()

      const status = getByText(
        sslCertificateResponseMock.active ? 'Active' : 'Inactive'
      )
      expect(status).toBeInTheDocument()

      const allDate = getAllByText(
        formatValueByType(
          sslCertificateResponseMock.expires_at,
          DetailsItemTypes.Date
        )
      )
      expect(allDate).toHaveLength(4)

      const createdByUser = getByText(
        sslCertificateResponseMock.created_by_user.name
      )
      expect(createdByUser).toBeInTheDocument()

      expect(navigateMock).toBeCalledTimes(0)
    })
  })
})
