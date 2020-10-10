import styled from 'styled-components'

import CoreLoader from '../../../app/components/core/Loader'
import { getColor, getFont } from '../../../app/helpers/theme'

interface StyledProps {
  spaceTop?: boolean
}

export const Loader = styled(CoreLoader)`
  margin-top: 42px;
`

export const ContentImage = styled.div<StyledProps>`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  border-bottom: 1px solid ${getColor('gray20')};
  padding: 10px 0px;
`

export const Img = styled.img`
  margin: 0;
  padding: 0;
  max-width: 100%;
  max-height: 100%;
`

export const ContentFlex = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
`

export const CopyClipboard = styled.span`
  cursor: pointer;
  color: ${getColor('primary')};
  font-family: ${getFont('robotoDefault')};
  font-size: 13px;
  font-weight: bold;
  text-decoration: none;
  letter-spacing: 0;
  padding-bottom: 10px;

  &:hover, &:focus {
    color: ${getColor('gray40')};
  }
`
