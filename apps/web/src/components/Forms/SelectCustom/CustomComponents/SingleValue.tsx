import React from 'react'
import {
  OptionsType,
  OptionProps as OptionReactSelectProps,
  GroupTypeBase,
} from 'react-select'

import { OptionProps } from '../index'
import { OptionBody } from './Option'

import { OptionSelected } from './styled'

export default ({
  data,
  ...args
}: OptionReactSelectProps<
  OptionsType<OptionProps>,
  boolean,
  GroupTypeBase<OptionsType<OptionProps>>
>) => {
  const iconOption: string = data.iconOption
  const option: string = data.option
  const optionDescription: string = data.optionDescription
  const iconOptionDescription: string = data.iconOptionDescription

  const { hideFirstIcon, hideSecondIcon } = args.selectProps

  const optionConfiguration = {
    hideFirstIcon,
    iconOption,
    option,
    hideSecondIcon,
    iconOptionDescription,
    optionDescription,
  }

  return (
    <OptionSelected>
      <OptionBody optionConfiguration={optionConfiguration} />
    </OptionSelected>
  )
}
