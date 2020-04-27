import styled from 'styled-components'

import { getColor } from 'app/helpers/theme'

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`

export const GridContainer = styled.div`
  flex: 1;
  background: ${getColor('white')};
`
