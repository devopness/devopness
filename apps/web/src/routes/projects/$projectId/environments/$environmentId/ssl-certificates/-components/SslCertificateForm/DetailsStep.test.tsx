import React from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { render, screen } from 'tests-utils/custom-render'

import { DetailsStep, type DetailsStepFormData } from './DetailsStep'

jest.mock('src/services/hooks/virtualHost', () => ({
  useVirtualHosts: () => ({
    data: [],
    isLoading: false,
  }),
}))

function CertificateDetailsForm() {
  const methods = useForm<DetailsStepFormData>()

  return (
    <FormProvider {...methods}>
      <DetailsStep
        projectId={1}
        environmentId={2}
      />
    </FormProvider>
  )
}

describe('SSL certificate details', () => {
  it('shows the virtual host DNS prerequisite and links to the setup guide', () => {
    render(<CertificateDetailsForm />)

    expect(
      screen.getByText(
        /domain must point to the public IP addresses of the servers linked to the virtual host/i
      )
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /DNS setup guide/i })
    ).toHaveAttribute(
      'href',
      `${import.meta.env.VITE_DEVOPNESS_URL_DOCS}/virtual-hosts/add-virtual-host/`
    )
  })
})
