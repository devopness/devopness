import React from 'react'
import { Controller } from 'react-hook-form'

import { FormControl } from '@material-ui/core'

import { Group, Label } from './style'
import { Paragraph } from 'src/components/FormCheckbox/style'
import { getColor } from 'src/helpers/theme'

type ControllerProps = Parameters<typeof Controller>[0]
type GroupProps = React.ComponentProps<typeof Group>
type RootProps = {
  label: string
  control: ControllerProps['control']
  name: ControllerProps['name']
  rules: ControllerProps['rules']
  error?: string
  direction?: GroupProps['direction']
  children: React.ReactNode
}
function Root({
  label,
  rules,
  name,
  control,
  children,
  error,
  direction = 'row',
}: RootProps) {
  return (
    <FormControl
      component="fieldset"
      error={Boolean(error)}
    >
      <Label>{label}</Label>
      <Controller
        rules={rules}
        control={control}
        name={name}
        render={(field) => (
          <Group
            {...field}
            direction={direction}
          >
            {React.Children.map(children, (child) =>
              React.cloneElement(child as React.ReactElement, {
                error,
              })
            )}
          </Group>
        )}
      />
      <Paragraph
        color={getColor('tailwind.red.500')}
        textAlign="end"
      >
        {error}
      </Paragraph>
    </FormControl>
  )
}

export { Root }
