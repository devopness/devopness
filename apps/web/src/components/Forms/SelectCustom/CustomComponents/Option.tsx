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

export interface OptionConfigurationProps extends Omit<OptionProps, 'value'> {
  hideFirstIcon: any
  hideSecondIcon: any
}

interface OptionBodyProps {
  optionConfiguration: OptionConfigurationProps
}

export const OptionBody = ({ optionConfiguration }: OptionBodyProps) => {
  const {
    hideFirstIcon,
    label,
    iconNameLabel,
    hideSecondIcon,
    iconNameLabelDescription,
    labelDescription,
  } = optionConfiguration

  return (
    <>
      <OptionValue>
        {!hideFirstIcon &&
          iconNameLabel &&
          iconLoader(iconNameLabel, 13, '', 0.5)}
        <FirstOption>{label}</FirstOption>
      </OptionValue>
      <OptionValue>
        {!hideSecondIcon &&
          iconNameLabelDescription &&
          iconLoader(iconNameLabelDescription, 13, '', 0.5)}
        <SecondOption>{labelDescription}</SecondOption>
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
    <components.Option {...args} data={data}>
      <OptionBody optionConfiguration={optionConfiguration} />
    </components.Option>
  )
}

export default memo(Option)
