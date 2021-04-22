import React from 'react'
import Skeleton from 'src/components/Skeleton'

import {
  Container,
  WrapperTitle,
  WrapperParagraph,
  Line,
  WrapperButton,
} from './styled'

const Loading: React.FC = () => {
  return (
    <Container>
      <WrapperTitle>
        <Skeleton
          className="skeleton-title"
          width={290}
          height={18}
          borderRadius={2}
        />
      </WrapperTitle>
      <WrapperParagraph className="wrapper-paragraph">
        <Skeleton
          className="skeleton-paragraph"
          width={240}
          height={12}
          borderRadius={2}
        />
        <Skeleton
          className="skeleton-paragraph"
          width={200}
          height={12}
          borderRadius={2}
        />
      </WrapperParagraph>
      <Line />
      <WrapperButton>
        <Skeleton
          className="skeleton-button"
          width={84}
          height={34}
          borderRadius={20}
        />
        <Skeleton
          className="skeleton-button"
          width={84}
          height={34}
          borderRadius={20}
        />
      </WrapperButton>
    </Container>
  )
}

export default Loading
