import styled from 'styled-components'

import { getColor } from 'src/helpers/theme'

import Component from './component'

export default styled(Component)`
  margin-right: 3%;
  padding-top: 24px;

  @media (max-width: 960px) {
    margin-left: 3%;
  }

  & button {
    margin-left: 15px;
  }

  & span {
    font-size: 16px;
    color: ${getColor('inputFontColor')};
  }
`
