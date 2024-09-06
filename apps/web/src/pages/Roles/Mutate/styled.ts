import styled from 'styled-components'

export const StyledWrapper = styled.div<{ width: string }>`
  & td:last-child {
    width: ${({ width }) => width};
  }
`
