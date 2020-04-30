import styled from 'styled-components'

import CoreButton from 'app/components/core/Button'
import { getColor, getBgColor } from 'app/helpers/theme'

export const Button = styled(CoreButton)`
  &:hover, &:focus {
    background-color: ${getBgColor('secondary')};
    color: ${getColor('white')};
    border: 0;
  }

  width: 100%;
`

export const Header = styled.h1`
  text-align: center;
  font-family: inherit;
  margin-bottom: 50px;
  color: ${getColor('secondary')};
`

export const SubText = styled.p`
  text-align: justify;
  font-size: 14px;
  font-family: inherit;
  margin-bottom: 25px;
  color: ${getColor('secondary')};
`

export const ControlContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: 15px;
  padding:  40px 0px;
  justify-items: center;
`
