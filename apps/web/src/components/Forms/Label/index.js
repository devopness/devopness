import React from 'react'
import PropTypes from 'prop-types'

import Tooltip from 'app/components/core/Tooltip'
import { getColor } from 'app/helpers/theme'

import {
  LabelElement,
  FlexBox,
  QuestionIcon
} from './styled'

const Label = ({ value, helpValue, help }) => {
  return (
    <FlexBox>
      <LabelElement>{value}</LabelElement>
      {
        help && (
          <Tooltip
            title={helpValue}
            placement={'right-start'}
            simpleText
            styles={{
              backgroundColor: getColor('darkGray'),
              color: getColor('white'),
            }}
          >
            <QuestionIcon />
          </Tooltip>
        )
      }
    </FlexBox>
  )
}

Label.propTypes = {
  value: PropTypes.string,
  helpValue: PropTypes.string,
  help: PropTypes.bool,
}

export default Label
