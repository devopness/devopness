import styled from 'styled-components'

import CoreHeader from '../../../app/components/core/Header'
import { getFont, getColor, mediaQueryUpTo } from '../../../app/helpers/theme'

export const MainContainer = styled.div`
  overflow: hidden;

  & h5 {
    @media(max-height: 768px){
      padding: 20px 15%;
    }
  }
`

export const ContainerForm = styled.div`
  display: grid;
  align-items: center;
  height: 100%;
`

export const GridButtons = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr auto auto;
  grid-column-gap: 30px;
  align-items: center;
`

export const LeftButton = styled.div`
  grid-column: 1 / 4;
  grid-row: 1 / 2;
`

export const RightButton = styled.div`
  grid-column: 6 / 7;
  grid-row: 1 / 2;
`
