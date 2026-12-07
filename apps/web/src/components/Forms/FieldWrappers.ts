import styled from 'styled-components'

interface FieldWrapperProps {
  size: number
}

export const MultipleFieldWrapper = styled.div`
  display: flex;
  justify-content: space-between;
`

export const FieldWrapper = styled.div<FieldWrapperProps>`
  width: ${({ size }) => `${size}%`};
`
