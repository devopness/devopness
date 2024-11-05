import type { PropsWithChildren } from 'react'
import React from 'react'

import styled from 'styled-components'

const StyledDiv = styled.div`
  height: 100%;

  /**
   * These divs are added by the router to allow Route elements to be focusable
   * Applying "height: 100%" here enables the Page Container's height to be used
   * by the Route page components
   *
   * @see {@link https://reach.tech/router/accessibility}
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/tabindex tabindex}
   */
  & > div[tabindex='-1'] {
    height: 100%;
  }
`

function PublicWrapper({ children }: PropsWithChildren<unknown>) {
  return <StyledDiv>{children}</StyledDiv>
}

export default PublicWrapper
