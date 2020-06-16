import React from 'react'
import { Animated } from 'react-animated-css'

import {
  Grid,
  Card,
  Row,
  LineLoadingSkeleton
} from './styled'

const LoadingSkeleton = () => {
  return (
    <Grid>
      <Card>
        <Animated
          style={{ animationIterationCount: 'infinite' }}
          animationIn='flash'
          animationOut='flash'
          animationInDuration={3000}
        >
          <Row><LineLoadingSkeleton percent={50} /></Row>
          <Row><LineLoadingSkeleton small percent={30} /></Row>
          <Row><LineLoadingSkeleton small percent={50} /></Row>
        </Animated>
      </Card>
      <Card>
        <Animated
          style={{ animationIterationCount: 'infinite' }}
          animationIn='flash'
          animationOut='flash'
          animationInDuration={3000}
        >
          <Row><LineLoadingSkeleton percent={50} /></Row>
          <Row><LineLoadingSkeleton small percent={30} /></Row>
          <Row><LineLoadingSkeleton small percent={50} /></Row>
          <Row><LineLoadingSkeleton small percent={50} /></Row>
        </Animated>
      </Card>
    </Grid>
  )
}

export default LoadingSkeleton
