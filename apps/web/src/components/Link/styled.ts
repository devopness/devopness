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
  showUnderline: boolean
  showUnderlineOnHover: boolean
}

const LinkBaseStyle = css<ILink>`
  cursor: pointer;
  font-family: ${getFont('robotoDefault')};
  text-decoration: ${({ showUnderline }) =>
    showUnderline ? 'underline' : 'none'};
  margin-right: 5px;

  :hover {
    text-decoration: ${({ showUnderlineOnHover }) =>
      showUnderlineOnHover ? 'underline' : 'none'};
    color: ${getColor('tailwind.blue.950')};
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
