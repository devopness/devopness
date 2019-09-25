import styled from 'styled-components'

export const BodyContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;

  & > div {
    box-sizing: border-box;
  }
`

export const TableContainer = styled.div`
  overflow: auto;
  flex: 1;

  & > table {
    min-width: 1000px;
  }
`
