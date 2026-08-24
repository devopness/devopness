import React, { memo } from 'react'
import type {
  GroupBase,
  OptionProps as OptionReactSelectProps,
} from 'react-select'
import { components } from 'react-select'
import type { Icon } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'

import type { OptionProps } from '../index'
import { FirstOption, OptionValue, SecondOption } from './styled'

export interface OptionConfigurationProps extends Omit<OptionProps, 'value'> {
  hideFirstIcon?: boolean
  hideSecondIcon?: boolean
}

interface OptionBodyProps {
  optionConfiguration: OptionConfigurationProps
}

export function OptionBody({ optionConfiguration }: OptionBodyProps) {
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
          iconLoader(iconNameLabel as Icon, 13, '', 0.5)}
        <FirstOption>{label}</FirstOption>
      </OptionValue>
      <OptionValue>
        {!hideSecondIcon &&
          iconNameLabelDescription &&
          iconLoader(iconNameLabelDescription as Icon, 13, '', 0.5)}
        <SecondOption>{labelDescription}</SecondOption>
      </OptionValue>
    </>
  )
}

function Option({
  data,
  ...args
}: OptionReactSelectProps<OptionProps, boolean, GroupBase<OptionProps>>) {
  const iconNameLabel = data.iconNameLabel
  const label: string = data.label
  const labelDescription: string = data.labelDescription ?? ''
  const iconNameLabelDescription = data.iconNameLabelDescription

  const { hideFirstIcon, hideSecondIcon } = (args.selectProps as any) ?? {}

  const optionConfiguration: OptionConfigurationProps = {
    hideFirstIcon: Boolean(hideFirstIcon),
    hideSecondIcon: Boolean(hideSecondIcon),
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
