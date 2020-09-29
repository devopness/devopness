import React from 'react'

import { Wrapper, WrapperContainer } from './styled'

type IllustrationProps = {
  children: React.ReactNode
}

const Illustration = (props: IllustrationProps) => (<Wrapper>
  <WrapperContainer>
    {props.children}
  </WrapperContainer>
</Wrapper>)

export default Illustration
