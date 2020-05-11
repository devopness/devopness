import styled from 'styled-components'

import { getColor } from 'app/helpers/theme'

import CoreButton from 'app/components/core/Button'
import CoreTable from 'app/components/core/Table'

export const Table = styled(CoreTable)`
  padding:25px;
    &&& {
    height: 63px;
    max-height: 63px;
    box-sizing:border-box;
  }
`
export const Container = styled.div`
  border-radius:10px;
  border: 1px solid ${getColor('stroke')};
  background-color: ${getColor('white')};
`

export const ActionsControl = styled.div`
  display: flex;
  justify-content: flex-start;
`

export const Button = styled(CoreButton)`
  min-width: 120px;

  &:hover, &:focus {
    background-color: ${getColor('secondary')};
    color: ${getColor('white')};
  }
`
export const ButtonIcon = styled.button`
  color: ${getColor('basic')};
  background-color: ${getColor('transparent')};
  min-width: 40px;
  font-size: 12px;
  opacity: 1;
  text-transform: uppercase;
  border: none;
  outline: none;
  cursor: pointer;

  &:hover, &:focus {
    color: ${({ hoverColor }) => hoverColor ? getColor(hoverColor) : getColor('lightHighlight')};
  }
`
