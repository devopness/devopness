import React from 'react'
import PropTypes from 'prop-types'

import Text from 'app/components/core/Text'

import {
  BarLoader,
  PageLoader,
  CircleLoader,
  LoaderContainer,
  BubbleSpinLoader
} from './styled'

const variants = {
  bar: BarLoader,
  page: PageLoader,
  circle: CircleLoader,
  bubbleSpinner: BubbleSpinLoader
}

const Loader = ({ text, variant, ...restProps }) => {
  const Loader = variants[variant]
  if (variant === 'page') {
    return <Loader />
  }

  return (
    <LoaderContainer {...restProps} >
      <Loader {...restProps} />

      {text && <Text small>{text}</Text>}
    </LoaderContainer>
  )
}

Loader.propTypes = {
  text: PropTypes.string,
  variant: PropTypes.oneOf(Object.keys(variants)),
}

Loader.defaultProps = {
  variant: 'page',
}

export default Loader
