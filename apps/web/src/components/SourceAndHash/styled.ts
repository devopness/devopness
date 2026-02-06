import styled, { css } from 'styled-components'

interface StyledProps {
  $withEllipsis?: boolean
}

const withEllipsisCss = css`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const SourceAndHashSpan = styled.span<StyledProps>`
  ${(props) => props?.$withEllipsis && withEllipsisCss}
  margin-right: ${(props) => (props?.$withEllipsis ? 5 : 0)}px;
  user-select: none;
`

export const WrapperCommit = styled.div`
  display: flex;
`
