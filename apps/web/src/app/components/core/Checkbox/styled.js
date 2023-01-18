import styled from 'styled-components'
import { getColor } from 'src/helpers/theme'

export const CheckboxContainer = styled.div`
  display: inline-block;
  vertical-align: middle;
`

export const Icon = styled.svg`
  fill: none;
  stroke: white;
  stroke-width: 4px;
`

export const HiddenCheckbox = styled.input.attrs({ type: 'checkbox' })`
         border: 0;
         clip: rect(0 0 0 0);
         clip-path: inset(50%);
         height: 1px;
         margin: -1px;
         overflow: hidden;
         padding: 0;
         position: absolute;
         white-space: nowrap;
         width: 1px;
       `

export const StyledCheckbox = styled.div`
  display: inline-block;
  width: 16px;
  height: 16px;
  background: ${props => (props.checked ? getColor('primary') : getColor('white'))};
  border-radius: 4px;
  border: 1px solid ${getColor('secondaryVariant')};
  transition: all 150ms;
  cursor: pointer;

  ${HiddenCheckbox}:focus + & {
    box-shadow: 0 0 0 3px ${getColor('primary')};
  }

  ${Icon} {
    visibility: ${props => (props.checked ? 'visible' : 'hidden')}
  }
`
