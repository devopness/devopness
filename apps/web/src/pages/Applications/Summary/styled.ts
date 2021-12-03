import styled, { css } from 'styled-components'
import { getColor } from 'src/helpers/theme'

interface StyledProps {
  withEllipsis?: boolean
}

const withEllipsis = css`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const ActionsContainer = styled.div`
  display: flex;
  justify-content: flex-end;

  > devopness-button {
    margin: 0 5px;
  }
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
  margin-right: ${(props) => (props?.withEllipsis ? 5 : 0)}px;
  user-select: none;
`
