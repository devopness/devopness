import React from 'react'

import {
  components,
  OptionProps as OptionReactSelectProps,
  GroupBase,
} from 'react-select'

import iconLoader from 'src/helpers/iconLoader'
import type { OptionProps } from '../index'

export default (
  args: OptionReactSelectProps<OptionProps, boolean, GroupBase<OptionProps>>
) => (
  <components.DropdownIndicator {...args}>
    {iconLoader('sort')}
  </components.DropdownIndicator>
)
