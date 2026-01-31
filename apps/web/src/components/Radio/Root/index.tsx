import React from 'react'
import { Controller } from 'react-hook-form'

import FormControl from '@mui/material/FormControl'

import { Paragraph } from 'src/components/FormCheckbox/style'
import { getColor } from 'src/helpers/theme'
import { Group, Label } from './style'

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
        render={({ ref, ...controllerProps }) => (
          <Group
            {...controllerProps}
            // RadioGroup calls onChange with (event, value), map to React Hook Form's onChange
            onChange={(_event, value) => controllerProps.onChange(value)}
            value={controllerProps.value}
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
        color={getColor('red.500')}
        $textAlign="end"
      >
        {error}
      </Paragraph>
    </FormControl>
  )
}

export { Root }
