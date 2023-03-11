import styled, { css } from 'styled-components'

interface StyledProps {
  withEllipsis?: boolean
}

const withEllipsis = css`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const BranchAndHashSpan = styled.span<StyledProps>`
  ${(props) => props?.withEllipsis && withEllipsis}
  margin-right: ${(props) => (props?.withEllipsis ? 5 : 0)}px;
  user-select: none;
`

export const WrapperCommit = styled.div`
  display: flex;
`
