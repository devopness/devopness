import styled, { css } from 'styled-components'
import { Color, getColor, getFont } from 'src/helpers/theme'
import { Link as LinkReachRouter } from '@reach/router'
import React from 'react'

export interface ILink {
  href?: string
  children: React.ReactNode
  color: Color
  fontSize: '13px' | '14px'
  fontWeight: 'normal' | 'bold'
}

const LinkBaseStyle = css`
  cursor: pointer;
  font-family: ${getFont('robotoDefault')};
  text-decoration: underline;
  margin-right: 5px;

  :hover {
    text-decoration: none;
    color: ${getColor('secondary')};
  }
`

export const StyledLink = styled.a<ILink>`
  ${LinkBaseStyle};

  display: flex;
  align-items: center;

  ${({ color }) => css`
    color: ${getColor(color)};
  `}

  ${({ fontSize }) => css`
    font-size: ${fontSize};
  `}

  ${({ fontWeight }) => css`
    font-weight: ${fontWeight};
  `}

  & > svg {
    padding-left: 0.1875rem; /* => 3px */
  }
`

export const ReachLink = styled(LinkReachRouter)<ILink>`
  ${LinkBaseStyle};
  ${({ color }) => css`
    color: ${getColor(color)};
  `}

  ${({ fontSize }) => css`
    font-size: ${fontSize};
  `}

  ${({ fontWeight }) => css`
    font-weight: ${fontWeight};
  `}
`
