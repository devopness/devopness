import React, { memo } from 'react'

import Tooltip from '../../../components/Tooltip'
import { getColor } from '../../../helpers/theme'

import {
  LabelElement,
  ContentFlex,
  QuestionIcon
} from './styled'

export interface LabelProps {
  value: string;
  help?: boolean;
  helpValue?: string;
}

const Label = ({ value, help, helpValue }: LabelProps) => {
  return (
    <ContentFlex>
      <LabelElement className='translate'>{value}</LabelElement>
      {
        (help && helpValue) && (
          <Tooltip
            title={helpValue}
            placement='right-start'
            styles={{
              backgroundColor: getColor('gray40'),
              color: getColor('white'),
            }}
          >
            <QuestionIcon />
          </Tooltip>
        )
      }
    </ContentFlex>
  )
}

export default memo(Label)
