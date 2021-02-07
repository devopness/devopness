import styled from 'styled-components'
import { getPropsColor, getFont } from 'src/helpers/theme'

export const MainContainer = styled.div`
  overflow: hidden;

  & h5 {
    @media(max-height: 768px){
      padding: 20px 15%;
    }
  }
`

export const LoaderContainer = styled.div`
  display: flex;
  flex-flow: row no-wrap;
  justify-content: center;
  align-items: center;

  height: 100%;
  color: ${getPropsColor('secondaryVariant')};
  font-family: ${getFont('robotoDefault')};
`
