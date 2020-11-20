import React from 'react'

import Tooltip from '../../../app/components/core/Tooltip'
import { getColor } from '../../../app/helpers/theme'

import {
  LabelElement,
  ContentFlex,
  QuestionIcon
} from './styled'

interface LabelProps {
  value: string;
  help?: boolean;
  helpValue?: string;
}

const Label: React.FC<LabelProps> = ({ children, value, helpValue, help }) => {
  return (
    <ContentFlex>
      <LabelElement className='translate'>{value}</LabelElement>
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
    </ContentFlex>
  )
}

export default Label
