import styled from 'styled-components'

import Close from 'app/components/core/icons/Close'
import CoreDialog from '@material-ui/core/Dialog'

import { getFont, getColor, getBgColor, propsFilter } from 'src/helpers/theme'
import ReturnButtom from 'app/components/core/ReturnButton/component'

export const Dialog = styled(CoreDialog)`
`

export const Header = styled.div`
  background-color: ${getBgColor('modalHeader')};
  font-family: ${getFont('helveticaFallback')};
  color: ${getColor('secondary')};
  font-weight: bold;
  font-size: 16px;
  display: flex;
  position: relative;
  flex: 1;
  padding: 10px;
  text-align: center;
  border-radius: 10px 10px 0px 0px;

  & span {
    margin: 0 auto;
  }
`

export const Body = styled.div`
  min-width: 360px;
  overflow: ${props => props.overflow && 'visible'};
`

export const CloseIcon = styled(propsFilter(Close, ['absolute']))`
  right: 0;
  font-size: 16px;
  opacity: 0.7;
  position: absolute;
  cursor: pointer;
  padding: 12px;
  padding-top: ${props => !props.absolute && '0'};
  z-index: 1;
`
export const ReturnState = styled(ReturnButtom)`
  left: 0;
  position: absolute;
  display: flex;
  align-items: center;
  opacity: 0.7;
  font-size: 16px;
  cursor: pointer;

  & svg {
    font-size: 14px;
    padding-right: 12px;
  }

  &&& {
    margin-left: 12px;
  }
`
