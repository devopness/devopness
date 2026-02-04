import React from 'react'
import type {
  GroupBase,
  OptionProps as OptionReactSelectProps,
  Options,
} from 'react-select'

import type { OptionProps } from '../index'
import { NoOption as NoOptionDiv, Wrapper } from './styled'

type NoOptionsMessageProps = OptionReactSelectProps<
  Options<OptionProps>,
  boolean,
  GroupBase<Options<OptionProps>>
>

function NoOptionsMessage(props: NoOptionsMessageProps) {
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
