import React from 'react'

import Tooltip from '../../../app/components/core/Tooltip'
import { getColor } from '../../../app/helpers/theme'

import {
  LabelElement,
  FlexBox,
  QuestionIcon
} from './styled'

interface LabelProps {
  value: string;
  help?: boolean;
  helpValue?: string;
}

const Label: React.FC<LabelProps> = ({ value, helpValue, help }) => {
  return (
    <FlexBox>
      <LabelElement>{value}</LabelElement>
      {
        help && (
          <Tooltip
            title={helpValue}
            placement={'right-start'}
            styles={{
              backgroundColor: getColor('gray40'),
              color: getColor('white'),
            }}
            disabled={false}
            onlyWithEllipsisPoints={false}
            simpleText={false}
          >
            <QuestionIcon />
          </Tooltip>
        )
      }
    </FlexBox>
  )
}

export default Label
