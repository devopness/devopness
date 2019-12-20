import styled from 'styled-components'
import CoreText from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'

import table, { Column as column } from 'app/components/core/Table'

import { getColor } from 'app/helpers/theme'

export const Table = styled(table)`
  padding: 0px 25px .5em;
  max-height: 63px;
`
export const Column = styled(column)`
  padding: 0px 25px;
  grid-column:${props => props.column}

`

export const Container = styled.div`
  text-align: center;
  border: 1px solid ${getColor('stroke')};
  background-color: ${getColor('background')};
  padding: 3em;
  margin: 4em auto;
  border-radius: 50%;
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

export const Button = styled(CoreButton)`
  min-width: unset;
  width: 100px;
  height: 24px;
  padding: 5px 24px;

  &:hover, &:focus {
    background-color: ${props => !props.withoutHover && getColor((props.color || props.background))};
    color: ${props => props.highlight && getColor('white')}
  }
`

export const StatusButton = styled(Button)`
  margin-right: 10px;
`
