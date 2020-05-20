import styled from 'styled-components'
import { BubbleLoader } from 'react-css-loaders'

import { getColor } from 'app/helpers/theme'

import CoreTable from 'app/components/core/Table'
import CoreCheckbox from 'app/components/core/Checkbox'
import CoreButton from 'app/components/core/Button'

export const Table = styled(CoreTable)`
  padding:25px;
    &&& {
    height: 63px;
    max-height: 63px;
    box-sizing:border-box;
  }
`
export const Container = styled.div`
  background-color: ${getColor('white')};
  border: 1px solid ${getColor('stroke')};
  border-radius: 10px;
`

export const Checkbox = styled(CoreCheckbox)``
export const ContainerText = styled.div`
  display: flex;
  text-align: center;
`

export const Text = styled.span`
  font-size: 0.8rem;
  color: ${props => (props.color ? getColor(props.color) : getColor('primary'))};
`

export const Icon = styled.div`
  width: 20px;
  height: 20px;
  margin: 0 10px;
  color: ${getColor('primary')};
`

export const TextWithBorder = styled.span`
  color: ${props => (props.color ? getColor(props.color) : getColor('primary'))};
  padding: 5px 15px;
  border: 1px solid #3f51b570;
  border-radius: 15px;
`

export const ActionBar = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;

  width: 100%;
  height: 50px;
`
export const Button = styled(CoreButton)`
  ${(props) => props.disabled && `
    border-color: ${getColor('secondaryVariant')};
    cursor: not-allowed;
    pointer-events: none;
  `}

  display: flex;
  justify-content: center;
  align-items: center;

  min-width: 150px;
  width: 100%;
  margin: 0 10px;

  :hover, :focus {
    transition: 0.5s;
  }
`
export const BubbleLoaders = styled(BubbleLoader)`
  &&& {
    margin: 0;
    margin-left: 12px;
    color: ${getColor('white')}
  }
`
