import React, { useMemo } from 'react'
import PropTypes from 'prop-types'
import { getColor } from 'src/helpers/theme'
import { CentralizedSvg } from './styled'

// INFO this component create a semi circle in svg with size equal as % of the entire circle.
// INFO https://medium.com/@pppped/how-to-code-a-responsive-circular-percentage-chart-with-svg-and-css-3632f8cd7705

const Unit = ({ size, index, color }) => {
  const getDegreesByPercent = (percentage) => {
    return percentage * (36 / 10)
  }

  const defaultSvg = useMemo(() => {
    return (<CentralizedSvg
      d='
        M18 2.0845
        a 15.9155 15.9155 0 0 1 0 31.831
        a 15.9155 15.9155 0 0 1 0 -31.831
      '
      transformOrigin='50% 50%'
      strokeDasharray={`${size}, 100`}
      fill='none'
      stroke={`${color}`}
      strokeWidth='1.2'
      transform={`rotate(${getDegreesByPercent(size * index)})`}
    />)
  }, [size, color, index])

  const counterSvg = useMemo(() => {
    return (<>
      <CentralizedSvg
        d='
          M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831
        '
        transformOrigin='50% 50%'
        strokeDasharray={`${size}, 100`}
        fill='none'
        stroke={`${color}`}
        strokeWidth='1.2'
        transform={`rotate(${getDegreesByPercent(size * index)})`}
      />
      <CentralizedSvg
        d='
          M18 2.0845
          a 15.9155 15.9155 0 0 1 0 31.831
          a 15.9155 15.9155 0 0 1 0 -31.831
        '
        transformOrigin='50% 50%'
        strokeDasharray={`1, 100`}
        fill='none'
        stroke='white'
        strokeWidth='6'
        transform={`rotate(${getDegreesByPercent(size * index)})`}
      />
    </>)
  }, [size, color, index])

  return size === 100 ? defaultSvg : counterSvg
}

Unit.propTypes = {
  size: PropTypes.number,
  index: PropTypes.number,
  color: PropTypes.string,
}

Unit.defaultProps = {
  color: getColor('slate.300'),
}
export default Unit
