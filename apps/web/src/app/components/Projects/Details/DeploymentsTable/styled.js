import styled from 'styled-components'

import CoreText from 'app/components/core/Text'

import { getColor } from 'app/helpers/theme'

export const Container = styled.div`
  width: 100%;
  background-color: ${getColor('background')};
`

export const ActionsContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: 1em;
`

export const Image = styled.img`
  margin-bottom: 1em;
`

export const Text = styled(CoreText)`
  &&& {
    font-size: 0.9rem;
    color: ${props => getColor(props.highlight ? 'white' : props.color || 'secondary')};
  }
`
