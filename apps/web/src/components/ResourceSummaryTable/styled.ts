import { getColor } from '@devopness/ui-react'
import styled from 'styled-components'

export const StyledTooltipTextWrapper = styled.div`
  /**
   * Ensures the tooltip text color is white
   */
  & span {
    color: ${getColor('white')};
  }
`
