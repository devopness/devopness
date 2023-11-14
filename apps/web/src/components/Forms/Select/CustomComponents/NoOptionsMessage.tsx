import React from 'react'
import type {
  OptionsType,
  OptionProps as OptionReactSelectProps,
  GroupTypeBase,
} from 'react-select'

import type { OptionProps } from '../index'
import { Wrapper, NoOption as NoOptionDiv } from './styled'

type NoOptionsMessageProps = OptionReactSelectProps<
  OptionsType<OptionProps>,
  boolean,
  GroupTypeBase<OptionsType<OptionProps>>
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
