import React from 'react'
import type {
  Options,
  OptionProps as OptionReactSelectProps,
  GroupBase,
} from 'react-select'

import type { OptionProps } from '../index'
import { Wrapper, NoOption as NoOptionDiv } from './styled'

type NoOptionsMessageProps = OptionReactSelectProps<
  Options<OptionProps>,
  boolean,
  GroupBase<Options<OptionProps>>
>

const NoOptionsMessage = (props: NoOptionsMessageProps) => {
  const defaultErrorMessage = 'No options...'
  const noOptionsMessage =
    props.selectProps.noOptionsMessage ??
    (({ inputValue }) =>
      inputValue
        ? `No matching itens for "${inputValue}"...`
        : defaultErrorMessage)
  const errorMessage =
    noOptionsMessage({
      inputValue: props.selectProps.inputValue ?? '',
    }) ?? defaultErrorMessage

  return (
    <Wrapper>
      <NoOptionDiv>{errorMessage}</NoOptionDiv>
    </Wrapper>
  )
}

export { NoOptionsMessage }
