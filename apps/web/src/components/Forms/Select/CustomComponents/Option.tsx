import React, { memo } from 'react'
import type {
  OptionProps as OptionReactSelectProps,
  GroupBase,
} from 'react-select'
import { components } from 'react-select'

import { iconLoader } from '@devopness/ui-react'
import type { Icon } from '@devopness/ui-react'

import type { OptionProps } from '../index'
import { OptionWrapper, OptionLabel } from './styled'

interface OptionConfigurationProps {
  iconName?: Icon | Omit<string, Icon>
  option: string
  iconSize?: number
}

interface OptionBodyProps {
  optionConfiguration: OptionConfigurationProps
}

export function OptionBody({ optionConfiguration }: OptionBodyProps) {
  const { iconName, iconSize, option } = optionConfiguration

  return (
    <>
      {iconName &&
        typeof iconName === 'string' &&
        iconLoader(iconName as Icon, iconSize || 13, '', 0.5, '')}
      <OptionLabel>{option}</OptionLabel>
    </>
  )
}

function Option({
  data,
  ...args
}: OptionReactSelectProps<OptionProps, boolean, GroupBase<OptionProps>>) {
  const optionConfiguration: OptionConfigurationProps = {
    iconName: data.icon as Icon,
    iconSize: data.iconSize || 18,
    option: data.label,
  }

  return (
    <components.Option
      {...args}
      data={data}
    >
      <OptionWrapper isCreateLink={data.isCreateLink}>
        <OptionBody optionConfiguration={optionConfiguration} />
      </OptionWrapper>
    </components.Option>
  )
}

export default memo(Option)
