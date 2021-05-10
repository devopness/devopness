import React from 'react'
import {
  OptionsType,
  OptionProps as OptionReactSelectProps,
  GroupTypeBase,
} from 'react-select'
import iconLoader from 'src/helpers/iconLoader'

import { OptionProps } from '../index'
import { OptionSelected, OptionSelectedLabel, Icon } from './styled'

export default (
  args: OptionReactSelectProps<
    OptionsType<OptionProps>,
    boolean,
    GroupTypeBase<OptionsType<OptionProps>>
  >
) => (
  <OptionSelected>
    {args.data?.icon && (
      <Icon optionSelected>{iconLoader(args.data.icon, 18)}</Icon>
    )}
    <OptionSelectedLabel>{args.data.label}</OptionSelectedLabel>
  </OptionSelected>
)
