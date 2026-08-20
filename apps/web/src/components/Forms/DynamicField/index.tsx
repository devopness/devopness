import type { RefObject } from 'react'
import React from 'react'
import { Input, TextArea } from '@devopness/ui-react'
import type { UseFormMethods } from 'react-hook-form'
import { Controller } from 'react-hook-form'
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
  inputref: RefObject<HTMLSelectElement> | RefObject<HTMLTextAreaElement>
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

const MapField = ({ type, inputref, sensitive, ...props }: MapFieldProps) =>
  ({
    string: (
      <Input
        {...props}
        type={sensitive ? 'password' : 'text'}
        autoComplete={sensitive ? 'new-password' : 'off'}
      />
    ),
    text: (
      <TextArea
        label={props.labelProps}
        inputRef={inputref as RefObject<HTMLTextAreaElement>}
        {...props}
        autoComplete="off"
      />
    ),
    number: (
      <Input
        {...props}
        type={type}
        autoComplete="off"
      />
    ),
    boolean: (
      <Select
        inputref={inputref as RefObject<HTMLSelectElement>}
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
