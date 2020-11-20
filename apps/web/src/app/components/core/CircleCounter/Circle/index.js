import React from 'react'
import PropTypes from 'prop-types'

import range from 'lodash/range'

import Unit from './Unit'

import { getCounterColor } from 'app/helpers/theme'

import {
  CentralizedSvgCanvas,
  CircleContainer,
  InfoContainer,
  CounterText,
  CounterTitle,
} from './styled'

const Circle = ({ data, title, small }) => {
  const getTotal = () => {
    let counter = 0
    data.map(type => { counter += type.count })
    return counter
  }

  const getSize = () => {
    return 100 / data.length
  }

  const RenderUnities = () => {
    let i = -1
    return data && data.length !== 0
      ? data.map((type, indexType) => (
        range(type.count)
          .map((unit, index) => {
            i++
            return (
              <Unit
                size={getSize()}
                key={type.label + index}
                color={getCounterColor(indexType)}
                index={i}
              />
            )
          })
      ))
      : (
        <Unit
          size={100}
          key={'default1'}
          index={0}
        />
      )
  }

  return (
    <CircleContainer small={small}>

      <InfoContainer>
        <CounterText className='translate' small={small}>
          {getTotal()}
        </CounterText>
        <CounterTitle className='translate' small={small}>
          {title}
        </CounterTitle>
      </InfoContainer>

      {data && <CentralizedSvgCanvas small={small} viewBox='0 0 36 36'>

        <RenderUnities />

      </CentralizedSvgCanvas>}

    </CircleContainer>
  )
}

Circle.propTypes = {
  small: PropTypes.bool,
  data: PropTypes.array,
  title: PropTypes.string,
}

export default Circle
