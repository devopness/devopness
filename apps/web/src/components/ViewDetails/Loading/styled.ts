import styled from 'styled-components'

import { getColor } from 'src/helpers/theme'

export const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr minmax(290px, 50%) 1fr;
  grid-column-gap: 2em;
  grid-row-gap: 42px;

  margin-top: 42px;
  margin-bottom: 42px;
`

export const Section = styled.div`
  grid-column: 2 / 3;
  border-bottom: 1px solid ${getColor('slate.300')};
`

export const Row = styled.div`
  display: flex;
  align-items: center;
  min-height: 42px;
`
