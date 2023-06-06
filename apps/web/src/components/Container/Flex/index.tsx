import React from 'react'

import { FlexContainerWrapper, FlexContainerWrapperProps } from './styled'

type FlexContainerProps = {
  children: React.ReactNode
} & FlexContainerWrapperProps
const FlexContainer = ({ children, ...props }: FlexContainerProps) => {
  return <FlexContainerWrapper {...props}>{children}</FlexContainerWrapper>
}

export default FlexContainer
