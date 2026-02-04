import React from 'react'
import type {
  GroupBase,
  OptionProps as OptionReactSelectProps,
  Options,
} from 'react-select'

import type { OptionProps } from '../index'
import { NoOption, Wrapper } from './styled'

export default (
  args: OptionReactSelectProps<
    Options<OptionProps>,
    boolean,
    GroupBase<Options<OptionProps>>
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
