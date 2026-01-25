import { getColor } from '@devopness/ui-react'
import styled from 'styled-components'

export const PageContainer = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  background-color: ${getColor('white')};
  min-height: 100vh;
  box-sizing: border-box;
`
