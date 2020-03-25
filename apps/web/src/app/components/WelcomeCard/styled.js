import styled from 'styled-components'
import Button from 'app/components/core/Button'
import text from 'app/components/core/Text'

import { isMobile, getFont } from 'app/helpers/theme'

export const Container = styled.div`
  display:grid;
  grid-template-columns: repeat(12, 8.33%);
`

export const ContentGrid = styled.div`
  grid-column: 5 / span 4;
  padding:0 30px;
  padding-top: 6em;

`

export const Text = styled(text)`
  &&{
    font-size: 16px
    }
`

export const BoldText = styled(text)`
  &&{
    font-weight: bold;
    font-size: 16px
    }
`
export const Title = styled(text)`
  &&{
    font-weight: bold;
    font-size: 32px;
    font-family: ${getFont('robotoMontserrat')};
    }
`

export const ProjectButton = styled(Button)`
  width: 100%;
  max-width: 415px;
`

export const ComponentContainer = styled.div`
  display: grid;
  grid-template-rows: 42px 42px 84px 42px 294px 84px 42px ;
  align-items: center;
  align-content: center;
  justify-items: center;
  text-align: center;
  width: 100%;
  justify-content:space-around;
  grid-auto-rows:42px;
  grid-gap: 1em;
  ${isMobile() && 'grid-template-rows: 84px 0px 84px 42px 294px 84px 42px ;'}
  
`

export const Block = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
  justify-content:space-around;
`
