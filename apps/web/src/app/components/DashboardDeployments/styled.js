import styled from 'styled-components'
import { mediaQueryUpTo } from 'app/helpers/theme'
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
    ${mediaQueryUpTo('xSmall', `
    min-width: 1000px;
  `)}
  }
`
