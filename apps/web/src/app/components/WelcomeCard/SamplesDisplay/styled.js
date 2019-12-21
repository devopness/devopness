import styled from 'styled-components'
import text from 'app/components/core/Text'

import { getColor } from 'app/helpers/theme'

export const BoldText = styled(text)`
  &&{
    font-weight: bold;
    font-size: 16px
    }
`

export const ProjectImage = styled.img`
  height: 90%;
  max-width: 100%;
  border-radius:1em 1em 0 0 ;
`
export const ImageContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  height: 100%;
  background: ${getColor('background')};
  border-radius: 1em 1em 0 0 ;
  border-bottom: 2px solid ${getColor('stroke')};
`

export const SamplesContainer = styled.div`
  display:grid;
  grid-template-columns:1fr 1fr;
  grid-gap: 2em;
  width: 100%;
`

export const ProjectContainer = styled.div`
  border: 1px solid ${getColor('stroke')};
  border-radius:1em;
  display: grid;
  grid-template-rows: auto 3em;
  align-items: center;
  background: ${getColor('white')};

`
