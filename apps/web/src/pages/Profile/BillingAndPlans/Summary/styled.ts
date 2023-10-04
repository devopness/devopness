import styled from 'styled-components'

interface FieldWrapperProps {
  size: number
}

export const MultipleFieldWrapper = styled.div`
  display: flex;
  justify-content: space-between;
`

export const Italic = styled.i`
  padding-right: 0.25em; // NOTE: default HTML space between words, using 'word-spacing: normal'
`

export const FieldWrapper = styled.div<FieldWrapperProps>`
  width: ${({ size }) => `${size}%`};
`
