import styled from 'styled-components'

interface GridProps {
  header?: boolean
}

export const Grid = styled.div<GridProps>`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: ${({ header }) => (header ? '10px' : '100%')};
`
