import React from 'react'
import {
  OptionsType,
  OptionProps as OptionReactSelectProps,
  GroupTypeBase,
} from 'react-select'

import { OptionProps } from '../index'
import { Wrapper, NoOption } from './styled'

export default (
  args: OptionReactSelectProps<
    OptionsType<OptionProps>,
    boolean,
    GroupTypeBase<OptionsType<OptionProps>>
  >
) => {
  const noOptions = () => {
    if (args.options.length === 0) {
      return <NoOption>No options...</NoOption>
    }
  }

  const noMatching = () => {
    if (args.selectProps.inputValue) {
      return (
        <NoOption>
          No matching itens for "{args.selectProps.inputValue}"...
        </NoOption>
      )
    }
  }

  return (
    <Wrapper>
      {noOptions()}
      {noMatching()}
    </Wrapper>
  )
}
