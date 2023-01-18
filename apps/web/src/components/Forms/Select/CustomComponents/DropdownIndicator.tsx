import React from 'react'

import {
  components,
  OptionsType,
  OptionProps as OptionReactSelectProps,
  GroupTypeBase,
} from 'react-select'

import iconLoader from 'src/helpers/iconLoader'

import { OptionProps } from '../index'
export default (
  args: OptionReactSelectProps<
    OptionsType<OptionProps>,
    boolean,
    GroupTypeBase<OptionsType<OptionProps>>
  >
) => (
  <components.DropdownIndicator {...args}>
    {iconLoader('sortIcon')}
  </components.DropdownIndicator>
)
