import styled from 'styled-components'

import { getFont } from 'app/helpers/theme'

import Component from './component'

export default styled(Component)`
  padding: 20px 50px 40px 50px;
  width: 600px;
  font-family: ${getFont()};

  & .tableContainer {
    border-radius: 10px;
    overflow: hidden;
    font-family: inherit;
  }

  & .dialog {
    maxWidth: unset !important;
  }

  & > h1 {
    text-align: center;
    font-family: inherit;
    margin-bottom: 50px;
  }

  & > p {
    text-align: center;
    font-family: inherit;
    margin-bottom: 25px;
  }
`
