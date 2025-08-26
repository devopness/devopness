import React from 'react'

import { Skeleton } from '@devopness/ui-react'

import { Container, Section, Row } from './styled'

function ViewDetailsLoading() {
  return (
    <Container aria-label="loading">
      <Section>
        <Row>
          <Skeleton
            width={240}
            height={20}
            borderRadius={2}
          />
        </Row>
        <Row>
          <Skeleton
            width={260}
            height={12}
            borderRadius={2}
          />
        </Row>
        <Row>
          <Skeleton
            width={260}
            height={12}
            borderRadius={2}
          />
        </Row>
      </Section>
      <Section>
        <Row>
          <Skeleton
            width={240}
            height={20}
            borderRadius={2}
          />
        </Row>
        <Row>
          <Skeleton
            width={260}
            height={12}
            borderRadius={2}
          />
        </Row>
        <Row>
          <Skeleton
            width={260}
            height={12}
            borderRadius={2}
          />
        </Row>
      </Section>
    </Container>
  )
}

export { ViewDetailsLoading }
export default ViewDetailsLoading
