import React from 'react'
import {
  components,
  OptionsType,
  OptionProps as OptionReactSelectProps,
  GroupTypeBase,
} from 'react-select'
import iconLoader from 'src/helpers/iconLoader'

import { OptionProps } from '../index'
import { OptionValue, Icon, OptionLabel } from './styled'

export default (
  args: OptionReactSelectProps<
    OptionsType<OptionProps>,
    boolean,
    GroupTypeBase<OptionsType<OptionProps>>
  >
) => (
  <components.Option {...args}>
    <OptionValue isCreateLink={args.data.isCreateLink}>
      {args.data?.icon && (
        <Icon isCreateLink={args.data.isCreateLink}>
          {iconLoader(args.data.icon, 18)}
        </Icon>
      )}
      <OptionLabel>{args.data.label}</OptionLabel>
    </OptionValue>
  </components.Option>
)
