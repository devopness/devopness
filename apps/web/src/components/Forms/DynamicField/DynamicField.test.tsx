import '@testing-library/jest-dom'

import type { ReactNode } from 'react'
import React from 'react'
import { render, screen } from '@testing-library/react'
import type { UseFormMethods } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'

import type { FieldTypes } from '.'
import DynamicField from '.'

const validation = {
  type: 'string' as FieldTypes,
  required: true,
  min: 0,
  max: 30,
}

function ReactHookFormWrapper({ children }: { children: ReactNode }) {
  const methods = useForm()

  return <FormProvider {...methods}>{children}</FormProvider>
}

const form = jest.fn() as unknown as UseFormMethods

describe('DynamicField', () => {
  it('renders a Input text field when passed type as string', () => {
    render(
      <DynamicField
        defaultValue={null}
        name="test"
        form={form}
        validation={{
          ...validation,
        }}
      />,
      {
        wrapper: ReactHookFormWrapper,
      }
    )

    const element = screen.getByTestId('rendered-field')

    expect(element.tagName).toEqual('INPUT')
    expect(element.getAttribute('type')).toEqual('text')
  })

  it('renders a Input number field when passed type as number', () => {
    render(
      <DynamicField
        defaultValue={null}
        name="test"
        form={form}
        validation={{
          ...validation,
          type: 'number',
        }}
      />,
      {
        wrapper: ReactHookFormWrapper,
      }
    )

    const element = screen.getByTestId('rendered-field')

    expect(element.tagName).toEqual('INPUT')
    expect(element.getAttribute('type')).toEqual('number')
  })

  it('renders a textarea field when passed type as text', () => {
    render(
      <DynamicField
        defaultValue={null}
        name="test"
        form={form}
        validation={{
          ...validation,
          type: 'text',
        }}
      />,
      {
        wrapper: ReactHookFormWrapper,
      }
    )

    const element = screen.getByTestId('rendered-field')

    expect(element.tagName).toEqual('TEXTAREA')
    expect(element.getAttribute('type')).toEqual('text')
  })

  it('renders a textarea field when passed type as text', () => {
    render(
      <DynamicField
        defaultValue={null}
        name="test"
        form={form}
        validation={{
          ...validation,
          type: 'boolean',
        }}
      />,
      {
        wrapper: ReactHookFormWrapper,
      }
    )

    const element = screen.getByText('Select...')

    expect(element).toBeInTheDocument()
  })

  it('renders the label when passed', () => {
    render(
      <DynamicField
        defaultValue={null}
        name="test"
        form={form}
        validation={{
          ...validation,
        }}
        labelProps={{
          value: 'testing',
        }}
      />,
      {
        wrapper: ReactHookFormWrapper,
      }
    )

    const label = screen.getByText('testing')

    expect(label).toBeInTheDocument()
  })
})
