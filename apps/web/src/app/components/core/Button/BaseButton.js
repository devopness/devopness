import styled from 'styled-components'

import { getFont, mediaQueryUpTo } from 'app/helpers/theme'
import { removeBlueMark } from 'app/helpers/styles'

const Button = styled.button`
  min-width: 160px;
  font-family: ${getFont('robotoDefault')};
  font-size: 16px;
  height: 42px;
  opacity: ${props => props.opacity || 1};
  padding: 10px 32px;
  border: none;
  border-radius: 20px 20px;
  text-transform: uppercase;
  cursor: pointer;

  ${({ small }) => small && `
    min-width: unset;
    width: 80px;
    height: 28px;
    font-size: 12px;
    padding: 0 15px;
  `}

  ${({ medium }) => medium && `
    min-width: unset;
    width: 120px;
    height: 28px;
    font-size: 12px;
    padding: 0 15px;
  `}

  &:disabled {
    opacity: 0.8;
  }

  ${mediaQueryUpTo('xSmall', `
    font-size: 14px;
    min-width: 140px;
    padding: 10px 24px;
  `)}

  ${removeBlueMark}
`

export default Button
