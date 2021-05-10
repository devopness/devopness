import React from 'react'
import {
  components,
  OptionsType,
  OptionProps as OptionReactSelectProps,
  GroupTypeBase,
} from 'react-select'

import { BiGitBranch } from 'react-icons/bi'
import { GoGitCommit } from 'react-icons/go'

import { OptionProps } from '../index'
import { OptionValue, OptionLabel, OptionLabelBranch } from './styled'

export default (
  args: OptionReactSelectProps<
    OptionsType<OptionProps>,
    boolean,
    GroupTypeBase<OptionsType<OptionProps>>
  >
) => {
  return (
    <components.Option {...args}>
      <OptionValue>
        {args.selectProps.hideFirstIcon !== true && (
          <BiGitBranch opacity={0.5} size={13} style={{ minWidth: '13px' }} />
        )}
        <OptionLabelBranch>{args.data.branch}</OptionLabelBranch>
      </OptionValue>
      <OptionValue>
        {args.selectProps.hideSecondIcon !== true && (
          <GoGitCommit opacity={0.5} size={13} style={{ minWidth: '13px' }} />
        )}
        <OptionLabel>{args.data.commit}</OptionLabel>
      </OptionValue>
    </components.Option>
  )
}
