import React from 'react'
import {
  OptionsType,
  OptionProps as OptionReactSelectProps,
  GroupTypeBase,
} from 'react-select'

import { OptionProps } from '../index'
import { OptionBody, OptionConfigurationProps } from './Option'

import { OptionSelected } from './styled'

export default ({
  data,
  ...args
}: OptionReactSelectProps<
  OptionsType<OptionProps>,
  boolean,
  GroupTypeBase<OptionsType<OptionProps>>
>) => {
  const iconNameLabel: string = data.iconNameLabel
  const label: string = data.label
  const labelDescription: string = data.labelDescription
  const iconNameLabelDescription: string = data.iconNameLabelDescription

  const { hideFirstIcon, hideSecondIcon } = args.selectProps

  const optionConfiguration: OptionConfigurationProps = {
    hideFirstIcon,
    hideSecondIcon,
    label,
    iconNameLabel,
    labelDescription,
    iconNameLabelDescription,
  }

  return (
    <OptionSelected>
      <OptionBody optionConfiguration={optionConfiguration} />
    </OptionSelected>
  )
}
