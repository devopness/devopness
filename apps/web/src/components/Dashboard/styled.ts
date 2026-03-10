import type { Color } from '@devopness/ui-react'
import { getColor } from '@devopness/ui-react'
import styled from 'styled-components'

const StyledCardListContainer = styled.section`
  padding: 0px 30px;
  padding-top: 10px;

  @media (max-width: 768px) {
    padding-left: 16px;
    padding-right: 16px;
  }
`

const StyledGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  grid-gap: 42px 30px;
  padding-bottom: 42px;
  width: 100%;
`

const StyledResourceList = styled.div`
  display: grid;
  width: 100%;
  height: 100%;
`

const StyledDivider = styled.div<{
  shouldShow: boolean
  borderColor?: Color
}>`
  display: ${({ shouldShow }) => (shouldShow ? 'block' : 'none')};
  border-bottom: 1px solid
    ${({ borderColor }) => getColor(borderColor ?? 'slate.300')};
`

const StyledResourceName = styled.span`
  display: block;
  font-size: 1rem;
  line-height: 1.25rem;
  min-height: 1.25rem;
  padding-bottom: 1rem;
  padding-left: 2rem;
  padding-right: 2rem;
  padding-top: 1rem;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

const StyledResourceListLoading = styled.div`
  align-items: center;
  display: flex;
  height: 100%;
  justify-content: center;
  min-height: 9.875rem;
  width: 100%;
`

const StyledAddResourceContainer = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
  justify-content: center;
  min-height: 9.875rem;
`

export {
  StyledAddResourceContainer,
  StyledCardListContainer,
  StyledDivider,
  StyledGrid,
  StyledResourceList,
  StyledResourceListLoading,
  StyledResourceName,
}
