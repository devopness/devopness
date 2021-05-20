import React from 'react'
import Skeleton from 'src/components/Skeleton'

import { Container, Section, Row } from './styled'

const Loading: React.FC = () => (
  <Container>
    <Section>
      <Row>
        <Skeleton width={240} height={20} borderRadius={2} />
      </Row>
      <Row>
        <Skeleton width={260} height={12} borderRadius={2} />
      </Row>
      <Row>
        <Skeleton width={260} height={12} borderRadius={2} />
      </Row>
    </Section>
    <Section>
      <Row>
        <Skeleton width={240} height={20} borderRadius={2} />
      </Row>
      <Row>
        <Skeleton width={260} height={12} borderRadius={2} />
      </Row>
      <Row>
        <Skeleton width={260} height={12} borderRadius={2} />
      </Row>
    </Section>
  </Container>
)

export default Loading
