import React, { memo } from 'react'
import {
  components,
  OptionsType,
  OptionProps as OptionReactSelectProps,
  GroupTypeBase,
} from 'react-select'

import { OptionProps } from '../index'
import { OptionValue, FirstOption, SecondOption } from './styled'
import iconLoader, { IconType } from 'src/helpers/iconLoader'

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
          iconLoader(iconNameLabel as IconType, 13, '', 0.5)}
        <FirstOption>{label}</FirstOption>
      </OptionValue>
      <OptionValue>
        {!hideSecondIcon &&
          iconNameLabelDescription &&
          iconLoader(iconNameLabelDescription as IconType, 13, '', 0.5)}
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
    <components.Option
      {...args}
      data={data}
    >
      <OptionBody optionConfiguration={optionConfiguration} />
    </components.Option>
  )
}

export default memo(Option)
