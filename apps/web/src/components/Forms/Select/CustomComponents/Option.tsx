import React, { memo } from 'react'
import {
  components,
  OptionsType,
  OptionProps as OptionReactSelectProps,
  GroupTypeBase,
} from 'react-select'
import iconLoader from 'src/helpers/iconLoader'

import { OptionProps } from '../index'
import { OptionWrapper, OptionLabel } from './styled'

interface OptionConfigurationProps {
  iconName: string
  option: string
  iconSize?: number
}

interface OptionBodyProps {
  optionConfiguration: OptionConfigurationProps
}

export const OptionBody = ({ optionConfiguration }: OptionBodyProps) => {
  const { iconName, iconSize, option } = optionConfiguration

  return (
    <>
      {iconName && iconLoader(iconName, iconSize || 13, '', 0.5)}
      <OptionLabel>{option}</OptionLabel>
    </>
  )
}

const Option = ({
  data,
  ...args
}: OptionReactSelectProps<
  OptionsType<OptionProps>,
  boolean,
  GroupTypeBase<OptionsType<OptionProps>>
>) => {
  const optionConfiguration = {
    iconName: data.icon,
    iconSize: data.iconSize || 18,
    option: data.label,
  }

  return (
    <components.Option {...args} data={data}>
      <OptionWrapper isCreateLink={data.isCreateLink}>
        <OptionBody optionConfiguration={optionConfiguration} />
      </OptionWrapper>
    </components.Option>
  )
}

export default memo(Option)
