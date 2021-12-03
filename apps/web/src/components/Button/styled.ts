import styled, { css } from 'styled-components'

import { ButtonProps } from './index'

export const ContentLoading = styled.div<ButtonProps>`
  ${({ revertOrientation }) => css`
    width: 13px;
    height: 13px;

    ${revertOrientation ? 'margin-left: 10px' : 'margin-right: 10px'}
  `}
`

export const ContentIcon = styled.div<ButtonProps>`
  ${({ revertOrientation }) => css`
    width: 13px;
    height: 13px;

    ${revertOrientation ? 'margin-left: 9px' : 'margin-right: 9px'}
  `}
`
