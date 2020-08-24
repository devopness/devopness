import React from 'react'

import {
  ContainerStyled,
  WrapperContent,
} from './styled'

interface Props {
  noTopMargin?: boolean;
  styles?: {
    bgWrapperContent?: string;
    height?: string;
  }
}

const Container: React.FC<Props> = ({ children, noTopMargin, styles }) => (<React.Fragment>
  <ContainerStyled noTopMargin={noTopMargin} >
    <WrapperContent styles={styles}>
      {children}
    </WrapperContent>
  </ContainerStyled>
</React.Fragment>)

export default Container
