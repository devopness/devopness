import styled from 'styled-components'

import { getFont, getColor } from 'src/helpers/theme'

export const FormCheckboxContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding-top: 5px;

  & div {
    display: flex;
    justify-content: flex-start;
    align-items: center;
  }
`
export const Paragraph = styled.div`
  font-family: ${getFont('robotoDefault')};
  padding-left: 5px;
  font-size: 13px;
  margin: 0;

  color: ${getColor('secondary')};

  & a {
    margin: 0px 5px;
  }

  & strong {
    white-space: nowrap;
    height: min-content;
    font-weight: 500;
  }
`
export const ErrorMsg = styled.p`
  font-family: ${getFont('robotoDefault')};
  font-size: 13px;
  align-self: flex-end;
  color: ${getColor('error')};
`
