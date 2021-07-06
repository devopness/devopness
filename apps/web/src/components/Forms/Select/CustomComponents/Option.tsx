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

const defaultIconSize = 18

const getIcon = (iconName: string, iconSize: number = defaultIconSize) => {
  return iconLoader(iconName, iconSize)
}

const Option = ({
  data,
  ...args
}: OptionReactSelectProps<
  OptionsType<OptionProps>,
  boolean,
  GroupTypeBase<OptionsType<OptionProps>>
>) => (
  <components.Option {...args} data={data}>
    <OptionValue isCreateLink={data.isCreateLink}>
      {data.icon && (
        <Icon isCreateLink={data.isCreateLink}>
          {getIcon(data.icon, data.iconSize)}
        </Icon>
      )}
      <OptionLabel>{data.label}</OptionLabel>
    </OptionValue>
  </components.Option>
)

export default React.memo(Option)
