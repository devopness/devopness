import React from 'react'
import {
  components,
  PlaceholderProps,
  OptionsType,
  GroupTypeBase,
} from 'react-select'
import { OptionProps } from '../index'

export default (
  args: PlaceholderProps<
    OptionsType<OptionProps>,
    boolean,
    GroupTypeBase<OptionsType<OptionProps>>
  >
) => {
  const hasError = Boolean(Object.keys(args.selectProps).includes('error'))
  if (hasError && args.selectProps.error) {
    const error = args.selectProps.error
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

  return <components.Placeholder {...args}>Select...</components.Placeholder>
}
