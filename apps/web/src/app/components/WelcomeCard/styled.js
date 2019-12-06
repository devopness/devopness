import styled from 'styled-components'
import Button from 'app/components/core/Button'
import text from 'app/components/core/Text'

import { isMobile, getFont } from 'app/helpers/theme'

export const Text = styled(text)`
  &&{
    font-size: 16px
    }
`

export const BoldText = styled(text)`
  &&{
    font-weight: 500;
    font-size: 16px
    }
`
export const Title = styled(text)`
  &&{
    font-weight: 500;
    font-size: 32px;
    font-family: ${getFont('robotoMontserrat')};
    }
`

export const ProjectButton = styled(Button)`
  width: auto;
`

export const ComponentContainer = styled.div`
  display: grid;
  grid-template-rows: 1fr 1fr 2fr 1fr 7fr 2fr 1fr ;
  grid-gap: 1em;
  align-items: center;
  text-align: center;
  width: 100%;
  justify-content:space-around;
`

export const StartProjectContainer = styled.div`
  display: grid;
  ${isMobile() ? 'grid-template-columns: 1fr 1fr;' : 'grid-template-rows: 1fr 1fr;'}
  grid-gap: 1em;
`
export const Block = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
  justify-content:space-around;
`
