import styled, { css } from 'styled-components'
import { getColor } from 'src/helpers/theme'

interface StyledProps {
  withEllipsis?: boolean;
}

const withEllipsis = css`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const ActionsContainer = styled.div`
  display: flex;
  justify-content: flex-end;

  > Button {
    margin: 0 5px;
  }
`

export const StatusContent = styled.div`
         display: flex;
         align-items: center;
       `

interface Props {
  icon?: string;
  revertOrientation?: boolean;
}

export const IconContent = styled.div<Props>`
  color: ${({ color }) => color ? getColor(color) : '#000'};
  width: 13px;
  height: 13px;
  ${({ icon, revertOrientation }) => {
    if (revertOrientation) {
      return icon ? 'margin-left: 9px' : 'margin-left: 10px'
    } else {
      return icon ? 'margin-right: 9px' : 'margin-right: 10px'
    }
  }};
`

export const Link = styled.a`
  text-decoration: none;
  color: ${getColor('primary')};
`

export const WrapperCommit = styled.div`
  display: flex;
`

export const BranchAndHash = styled.span<StyledProps>`
  ${(props) => props?.withEllipsis && withEllipsis}
  margin-right: ${(props) => props?.withEllipsis ? 5 : 0}px;
  user-select: none;
`
