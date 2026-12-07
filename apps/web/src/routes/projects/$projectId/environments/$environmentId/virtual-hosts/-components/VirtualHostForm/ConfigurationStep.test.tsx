import React from 'react'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { render, screen } from 'tests-utils/custom-render'

import { ConfigurationStep } from './ConfigurationStep'

jest.mock('src/services/hooks/applications', () => ({
  useApplications: jest.fn(() => ({
    data: [],
    isLoading: false,
  })),
}))

function FormWrapper({
  children,
  defaultValues,
}: {
  children: React.ReactNode
  defaultValues?: Record<string, unknown>
}) {
  const methods = useForm({
    defaultValues,
  })

  return <FormProvider {...methods}>{children}</FormProvider>
}

describe('ConfigurationStep', () => {
  it('shows the root directory and listen address fields when no application is linked', () => {
    render(
      <FormWrapper>
        <ConfigurationStep
          projectId={3}
          environmentId={3}
          virtualHost={undefined}
        />
      </FormWrapper>
    )

    expect(
      screen.getByText('Root directory (Optional)', {
        selector: 'label',
      })
    ).toBeInTheDocument()
    expect(
      screen.getByText('Application listen address (Optional)', {
        selector: 'label',
      })
    ).toBeInTheDocument()
    expect(screen.getByPlaceholderText('/public')).toBeInTheDocument()
  })

  it('shows the application-relative prefix when an application is linked', () => {
    render(
      <FormWrapper
        defaultValues={{
          application: {
            label: 'Linked App',
            value: 12,
          },
        }}
      >
        <ConfigurationStep
          projectId={3}
          environmentId={3}
          virtualHost={undefined}
        />
      </FormWrapper>
    )

    expect(screen.getByRole('link', { name: /Linked App/ })).toBeInTheDocument()
    expect(
      screen.getByText('Root directory (Optional)', {
        selector: 'label',
      })
    ).toBeInTheDocument()
    expect(
      screen.getByText('Application listen address (Optional)', {
        selector: 'label',
      })
    ).toBeInTheDocument()
    expect(screen.getByPlaceholderText('public')).toBeInTheDocument()
  })
})
