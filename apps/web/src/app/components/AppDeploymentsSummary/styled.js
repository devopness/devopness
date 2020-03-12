import styled from 'styled-components'
import CoreText from 'app/components/core/Text'
import CoreButton from 'app/components/core/Button'
import CoreTable, { Column as CoreColumn } from 'app/components/core/Table'

import { getColor } from 'app/helpers/theme'

export const Container = styled.div`
  text-align: center;
  border: 1px solid ${getColor('stroke')};
  background-color: ${getColor('background')};
  padding: 3em;
  margin: 4em auto;
  border-radius: 50%;
`
export const ActionsContainer = styled.div`
  display: grid;
  grid-template-columns:1fr 1fr;
  grid-gap:1em;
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

export const Table = styled(CoreTable)`
  padding: 0 25px 15px 30px;

  background-color: ${getColor('background')};

  border-top: 1px solid ${getColor('stroke')};
  && {  
    height: 53px;;
    max-height: 63px;
  }
  &:first-child{
    padding-left:25px;
    text-align: left;
    border-left: 1px solid ${getColor('stroke')};
    border-radius: 10px 0px 0px  0px;
  }
  &:last-child{
    padding-right:25px;

    border-right: 1px solid ${getColor('stroke')};
    border-radius: 0px 10px 0px  0px;
  }
`

export const Column = styled(CoreColumn)`
  padding-left: 25px;

  padding-right:30px;

  grid-column:${props => props.column};
  background-color: ${getColor('white')};
  border-bottom: 1px solid ${getColor('stroke')};
  &:first-child{
    padding-left:25px;

    border-left: 1px solid ${getColor('stroke')};
  }
  &:last-child{
    padding-right:25px;

    border-right: 1px solid ${getColor('stroke')};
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

export const HeaderControls = styled.div`
  display: flex;
`
