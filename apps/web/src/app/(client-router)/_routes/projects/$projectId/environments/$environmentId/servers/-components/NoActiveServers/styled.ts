import styled from 'styled-components'

export const Img = styled.img`
  margin: 0;
  padding: 0;
  max-width: 100%;
  height: auto;
`

export const ButtonGroup = styled.div<{ showServerList: boolean }>`
  display: grid;
  grid-template-columns: ${({ showServerList }) =>
    showServerList ? '125px 110px' : 'max-content'};
  justify-content: end;
  grid-column-gap: ${({ showServerList }) => showServerList && '15px'};
`
