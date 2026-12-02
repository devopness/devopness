import React from 'react'
import { FormProvider, useForm } from 'react-hook-form-v7'
import { render, screen } from 'tests-utils/custom-render'

import { ReviewStep } from './ReviewStep'

function FormWrapper({
  children,
  defaultValues,
}: {
  children: React.ReactNode
  defaultValues: Record<string, unknown>
}) {
  const methods = useForm({
    defaultValues,
  })

  return <FormProvider {...methods}>{children}</FormProvider>
}

describe('ReviewStep', () => {
  it('formats the root directory as an absolute path when no application is linked', () => {
    render(
      <FormWrapper
        defaultValues={{
          name: 'example.com',
          type: {
            label: 'Name-based',
            value: 'name-based',
          },
          root_directory: 'public',
          application_listen_address: 'http://localhost:3000',
        }}
      >
        <ReviewStep />
      </FormWrapper>
    )

    expect(screen.getByText('Root directory: /public')).toBeInTheDocument()
    expect(
      screen.getByText('Application listen address: http://localhost:3000')
    ).toBeInTheDocument()
  })

  it('formats the root directory as application-relative when an application is linked', () => {
    render(
      <FormWrapper
        defaultValues={{
          name: 'example.com',
          type: {
            label: 'Name-based',
            value: 'name-based',
          },
          application: {
            label: 'Linked App',
            value: 12,
          },
          root_directory: '/public',
          application_listen_address: 'http://localhost:3000',
        }}
      >
        <ReviewStep />
      </FormWrapper>
    )

    expect(
      screen.getByText('Root directory: Linked App / public')
    ).toBeInTheDocument()
  })
})
