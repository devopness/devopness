import type { RefObject } from 'react'
import React from 'react'
import type { UseFormMethods } from 'react-hook-form'
import { Controller } from 'react-hook-form'

import { Input } from '@devopness/ui-react'

import TextArea from '../TextArea'
import { Select } from 'src/components/Forms'

export interface LabelProps {
  value: string
  help?: boolean
  helpValue?: string
}

export type FieldTypes = 'text' | 'boolean' | 'number' | 'string'

interface MapFieldProps {
  type: FieldTypes
  name: string
  sensitive?: boolean
  placeholder?: string
  labelProps?: {
    value: string
    help?: boolean
    helpValue?: string
  }
  inputref: RefObject<HTMLSelectElement>
  error?: { message: string } | null
}
export interface DynamicFieldProps {
  name: string
  sensitive?: boolean
  placeholder?: string
  validation: {
    type: FieldTypes
    required: boolean
    min: number
    max: number
  }
  defaultValue:
    | string
    | number
    | boolean
    | null
    | { label: string; value: boolean }
  form: UseFormMethods
  error?: {
    message: string
  } | null
  labelProps?: LabelProps
}

const MapField = ({ type, ...props }: MapFieldProps) =>
  ({
    string: (
      <Input
        {...props}
        type={props.sensitive ? 'password' : 'text'}
      />
    ),
    text: (
      <TextArea
        {...props}
        type={type}
      />
    ),
    number: (
      <Input
        {...props}
        type={type}
      />
    ),
    boolean: (
      <Select
        {...props}
        options={[
          {
            label: 'Yes',
            value: true,
          },
          {
            label: 'No',
            value: false,
          },
        ]}
      />
    ),
  })[type]

export function DynamicField({
  defaultValue,
  name,
  sensitive,
  validation: { min, max, type, required },
  form,
  error,
  labelProps,
  placeholder,
}: DynamicFieldProps) {
  const validationMessage = `The ${labelProps?.value} value must be between ${min} and ${max}`
  const validation = {
    number: {
      required,
      min: {
        value: min,
        message: validationMessage,
      },
      max: {
        value: max,
        message: validationMessage,
      },
    },
    string: {
      required,
      minLength: {
        value: min,
        message: validationMessage,
      },
      maxLength: {
        value: max,
        message: validationMessage,
      },
    },
    text: {
      required,
      minLength: {
        value: min,
        message: validationMessage,
      },
      maxLength: {
        value: max,
        message: validationMessage,
      },
    },
    boolean: {
      required,
    },
  }

  return (
    <Controller
      control={form.control}
      name={name}
      rules={validation[type]}
      defaultValue={defaultValue ?? ''}
      render={({ ref, ...props }) => (
        <MapField
          labelProps={labelProps}
          type={type}
          inputref={ref}
          error={error}
          sensitive={sensitive}
          placeholder={placeholder}
          data-testid="rendered-field"
          {...props}
        />
      )}
    />
  )
}

export default DynamicField
