import styled from 'styled-components'
import CoreText from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'

import { getColor } from 'app/helpers/theme'

export const Text = styled(CoreText)`
  &&& {
    font-size: 0.9rem;
    color: ${props => getColor(props.highlight ? 'white' : props.color || 'secondary')};
  }
`

export const Container = styled.div`
  border: 1px solid ${getColor('stroke')};
  background-color: ${getColor('background')};
  margin: 4em auto;
  border-radius: 50%;
`

export const Image = styled.img`
  margin-bottom: 1em;
`

export const Button = styled(CoreButton)`
  &:hover, &:focus {
    background-color: ${props => getColor(props.color)};
    color: ${getColor('white')};
  }
  &&&{
    min-width:50px;
    padding:0px;
  }
`

export const ActionsControl = styled.div`
  display:grid;
  grid-template-columns: repeat( auto-fit, minmax(50px, 1fr) );
  grid-gap: 1rem;
`
