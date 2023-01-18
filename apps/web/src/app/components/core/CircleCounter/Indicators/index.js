import React from 'react'
import PropTypes from 'prop-types'

import { getCounterColor } from 'src/helpers/theme'

import {
  IndicatorsContainer,
  Indicator,
  ColorIndicator,
  IndicatorLabel,
} from './styled'

const Indicators = ({ data }) => {
  return (
    <IndicatorsContainer>
      {data.map((type, index) => (
        <Indicator key={type.label}>
          <ColorIndicator color={getCounterColor(index)} />
          <IndicatorLabel className='translate'>{type.label} ({type.count})</IndicatorLabel>
        </Indicator>
      ))}
    </IndicatorsContainer>

  )
}

Indicators.propTypes = {
  data: PropTypes.array,
}

export default Indicators
