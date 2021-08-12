import React, { memo } from 'react'
import {
  components,
  OptionsType,
  OptionProps as OptionReactSelectProps,
  GroupTypeBase,
} from 'react-select'

import iconLoader from 'src/helpers/iconLoader'

import { OptionProps } from '../index'
import { OptionValue, FirstOption, SecondOption } from './styled'

interface OptionConfigurationProps {
  hideFirstIcon: any
  iconOption: string
  option: string
  hideSecondIcon: any
  iconOptionDescription: string
  optionDescription: string
}

interface OptionBodyProps {
  optionConfiguration: OptionConfigurationProps
}

export const OptionBody = ({ optionConfiguration }: OptionBodyProps) => {
  const {
    hideFirstIcon,
    iconOption,
    option,
    hideSecondIcon,
    iconOptionDescription,
    optionDescription,
  } = optionConfiguration

  return (
    <>
      <OptionValue>
        {!hideFirstIcon && iconOption && iconLoader(iconOption, 13, '', 0.5)}
        <FirstOption>{option}</FirstOption>
      </OptionValue>
      <OptionValue>
        {!hideSecondIcon &&
          iconOptionDescription &&
          iconLoader(iconOptionDescription, 13, '', 0.5)}
        <SecondOption>{optionDescription}</SecondOption>
      </OptionValue>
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
    <components.Option {...args} data={data}>
      <OptionBody optionConfiguration={optionConfiguration} />
    </components.Option>
  )
}

export default memo(Option)
