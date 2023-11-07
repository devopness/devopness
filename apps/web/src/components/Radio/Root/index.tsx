import React from 'react'
import { Controller } from 'react-hook-form'

import { FormControl, RadioGroup } from '@material-ui/core'

import { Label } from './style'

type ControllerProps = Parameters<typeof Controller>[0]
type RootProps = {
  label: string
  control: ControllerProps['control']
  name: ControllerProps['name']
  rules: ControllerProps['rules']
  children: React.ReactNode
}
function Root({ label, rules, name, control, children }: RootProps) {
  return (
    <FormControl component="fieldset">
      <Label>{label}</Label>
      <Controller
        rules={rules}
        control={control}
        name={name}
        render={(field) => (
          <RadioGroup
            {...field}
          >
            {children}
          </RadioGroup>
        )}
      />
    </FormControl>
  )
}

export { Root }
