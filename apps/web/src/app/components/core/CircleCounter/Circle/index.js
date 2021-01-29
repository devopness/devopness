import React, { useMemo } from 'react'
import PropTypes from 'prop-types'

import range from 'lodash/range'

import Unit from './Unit'

import { getCounterColor } from 'src/helpers/theme'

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

  const zeroState = useMemo(() => (
    <Unit
      size={100}
      key={'default1'}
      index={0}
    />
  ), [])

  const RenderUnities = () => {
    let i = -1
    if (data && data.length !== 0) {
      return data.map((type, indexType) => {
        const numberSequence = range(type.count)

        if (numberSequence.length === 0) {
          return zeroState
        }

        return numberSequence
          .map((_, index) => {
            i++
            return (
              <Unit
                key={type.label + index}
                size={getSize()}
                color={getCounterColor(indexType)}
                index={i}
              />
            )
          })
      })
    }

    return zeroState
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
