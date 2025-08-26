import React from 'react'

import type { FlexContainerWrapperProps } from './styled'
import { FlexContainerWrapper } from './styled'

type FlexContainerProps = {
  children: React.ReactNode
} & FlexContainerWrapperProps
function FlexContainer({ children, ...props }: FlexContainerProps) {
  return <FlexContainerWrapper {...props}>{children}</FlexContainerWrapper>
}

export default FlexContainer
