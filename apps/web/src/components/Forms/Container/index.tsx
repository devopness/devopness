import React from 'react'

import { ContainerStyled, WrapperContent } from './styled'

export interface ContainerProps {
  noTopMargin?: boolean
  styles?: {
    bgWrapperContent?: string
    height?: string
  }
  children?: React.ReactNode
}

function Container(props: ContainerProps) {
  return (
    <React.Fragment>
      <ContainerStyled $noTopMargin={props?.noTopMargin}>
        <WrapperContent styles={props?.styles}>{props.children}</WrapperContent>
      </ContainerStyled>
    </React.Fragment>
  )
}

export default Container
