import styled from 'styled-components'

import { getColor, getFont, getOpacity } from 'app/helpers/theme'

import Column from './Column'
import Component from './component'

export { Column }

export default styled(Component)`
  width: 100%;
  border-spacing: 0;
  margin-bottom: 20px;
  font-family: ${getFont('robotoDefault')};

  & > thead {
    > tr {
      height: 80px;
      background-color: ${getOpacity(getColor('primary'), 0.4)};
    }

    td {
      vertical-align: bottom;
      padding: 10px 20px;
    }
  }
`
