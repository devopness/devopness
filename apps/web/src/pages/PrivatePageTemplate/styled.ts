import styled from 'styled-components'

import { getColor } from '../../app/helpers/theme'

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: calc(100vh - 150px);
`

export const GridContainer = styled.div`
  flex: 1;
  background: ${getColor('white')};
`
