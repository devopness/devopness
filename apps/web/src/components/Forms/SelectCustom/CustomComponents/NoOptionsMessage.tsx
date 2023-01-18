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
  const inputValue = args.selectProps.inputValue

  const noOptions = () => {
    if (args.options.length === 0 && !inputValue) {
      return <NoOption>No options...</NoOption>
    }
  }

  const noMatching = () => {
    if (inputValue) {
      return <NoOption>No match itens for "{inputValue}"</NoOption>
    }
  }

  return (
    <Wrapper>
      {noOptions()}
      {noMatching()}
    </Wrapper>
  )
}
