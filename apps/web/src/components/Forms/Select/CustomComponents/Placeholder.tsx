import React from 'react'
import type { PlaceholderProps, GroupBase } from 'react-select'
import { components } from 'react-select'

import type { OptionProps } from '../index'

export const Placeholder = (
  args: PlaceholderProps<OptionProps, boolean, GroupBase<OptionProps>>
) => {
  const selectProps = args.selectProps as any
  const hasError = Boolean(Object.keys(selectProps).includes('error'))
  if (hasError && selectProps.error) {
    const error = selectProps.error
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
