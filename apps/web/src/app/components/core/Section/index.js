import React from 'react'
import PropTypes from 'prop-types'

import {
  Text,
  Card,
  Container,
  RightAction,
} from './styled'

const Section = ({ children, title, className, action, ...otherProps }) => (
  <Container className={className}>
    <Text variant='subtitle1' color='secondary'>
      {title}

      {action && <RightAction>{action}</RightAction>}
    </Text>

    <Card {...otherProps}>
      {children}
    </Card>
  </Container>
)

Section.propTypes = {
  title: PropTypes.string.isRequired,
  action: PropTypes.node.isRequired,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
}

export default Section
