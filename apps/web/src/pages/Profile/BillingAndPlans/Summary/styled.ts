import { getColor } from '@devopness/ui-react'
import styled from 'styled-components'

interface FieldWrapperProps {
  size: number
}

const MultipleFieldWrapper = styled.div`
  display: flex;
  justify-content: space-between;
`

const Italic = styled.i`
  padding-right: 0.25em; // NOTE: default HTML space between words, using 'word-spacing: normal'
`

const FieldWrapper = styled.div<FieldWrapperProps>`
  width: ${({ size }) => `${size}%`};
`

export {
  MultipleFieldWrapper,
  Italic,
  FieldWrapper,
}
