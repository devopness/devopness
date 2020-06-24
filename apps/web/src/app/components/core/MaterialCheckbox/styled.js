import styled from 'styled-components'

export const Grid = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: ${({ header }) => header ? '10px' : '100%'};
`
