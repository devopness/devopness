import React, { memo } from 'react'
import {
  OptionsType,
  OptionProps as OptionReactSelectProps,
  GroupTypeBase,
} from 'react-select'

import { OptionProps } from '../index'
import { OptionBody } from './Option'
import { OptionSelectedWrapper } from './styled'

const SingleOption = ({
  data,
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
    <OptionSelectedWrapper>
      <OptionBody optionConfiguration={optionConfiguration} />
    </OptionSelectedWrapper>
  )
}

export default memo(SingleOption)
