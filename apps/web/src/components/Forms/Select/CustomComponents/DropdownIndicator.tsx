import React from 'react'
import type {
  GroupBase,
  OptionProps as OptionReactSelectProps,
} from 'react-select'
import { components } from 'react-select'
import iconLoader from 'src/helpers/iconLoader'

import type { OptionProps } from '../index'

export default (
  args: OptionReactSelectProps<OptionProps, boolean, GroupBase<OptionProps>>
) => (
  <components.DropdownIndicator {...args}>
    {iconLoader('sort')}
  </components.DropdownIndicator>
)
