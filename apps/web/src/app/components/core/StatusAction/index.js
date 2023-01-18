import styled from 'styled-components'
import { getColor, getFont } from 'src/helpers/theme'

import Component from './component'

export default styled(Component)`
  color: ${({ type }) => getColor(type)};
  cursor: ${({ onClick }) => onClick ? 'pointer' : 'unset'};
  font-family: ${getFont('robotoDefault')};
  font-size: 15px;


  & > span {
    margin-right: 15px;
  }
`
