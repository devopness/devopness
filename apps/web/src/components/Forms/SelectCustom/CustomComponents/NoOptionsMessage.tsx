import React from 'react'
import type {
  Options,
  OptionProps as OptionReactSelectProps,
  GroupBase,
} from 'react-select'

import type { OptionProps } from '../index'
import { Wrapper, NoOption } from './styled'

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
