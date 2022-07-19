import styled, { css } from 'styled-components'
import { getColor, getFont } from 'src/helpers/theme'
import { Link as LinkReachRouter } from '@reach/router'

export interface ILink {
  href?: string
  children: React.ReactNode
  color: 'primary' | 'secondary'
  fontSize: '13px' | '14px'
  fontWeight: 'normal' | 'bold'
}

export const StyledLink = styled.a<ILink>`
  cursor: pointer;
  font-family: ${getFont('robotoDefault')};
  text-decoration: underline;
  margin-right: 5px;

  ${({ color }) => css`
    color: ${getColor(color)};
  `}

  ${({ fontSize }) => css`
    font-size: ${fontSize};
  `}

  ${({ fontWeight }) => css`
    font-weight: ${fontWeight};
  `}

  :hover {
    text-decoration: none;
    color: ${getColor('secondary')};
  }
`

export const ReachLink = styled(LinkReachRouter)<ILink>`
  cursor: pointer;
  font-family: ${getFont('robotoDefault')};
  text-decoration: underline;
  margin-right: 5px;

  ${({ color }) => css`
    color: ${getColor(color)};
  `}

  ${({ fontSize }) => css`
    font-size: ${fontSize};
  `}

  ${({ fontWeight }) => css`
    font-weight: ${fontWeight};
  `}

  :hover {
    text-decoration: none;
    color: ${getColor('secondary')};
  }
`
