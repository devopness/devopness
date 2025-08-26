import React from 'react'
import type { PlaceholderProps, GroupBase } from 'react-select'
import { components } from 'react-select'

import type { OptionProps } from '../index'

export function Placeholder(
  args: PlaceholderProps<OptionProps, boolean, GroupBase<OptionProps>>
) {
  const hasError = Boolean(
    Object.keys(args.selectProps as any).includes('error')
  )
  if (hasError && (args.selectProps as any).error) {
    const error = (args.selectProps as any).error
    const isTypeRequired =
      Object.keys(error).includes('type') && error.type === 'required'

    if (!isTypeRequired) {
      return (
        <components.Placeholder {...args}>
          Error loading data
        </components.Placeholder>
      )
    }
  }

  return <components.Placeholder {...args} />
}
