import React from 'react'
import type {
  GroupBase,
  OptionProps as OptionReactSelectProps,
} from 'react-select'

import type { OptionProps } from '../index'
import type { OptionConfigurationProps } from './Option'
import { OptionBody } from './Option'
import { OptionSelected } from './styled'

export default ({
  data,
  ...args
}: OptionReactSelectProps<OptionProps, boolean, GroupBase<OptionProps>>) => {
  const iconNameLabel = (data as any).iconNameLabel as string | undefined
  const label: string = (data as any).label
  const labelDescription: string = (data as any).labelDescription ?? ''
  const iconNameLabelDescription = (data as any).iconNameLabelDescription as
    | string
    | undefined

  const { hideFirstIcon, hideSecondIcon } = (args.selectProps as any) ?? {}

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
