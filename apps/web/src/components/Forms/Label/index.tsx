import React, { memo } from 'react'

import Tooltip from '../../../components/Tooltip'
import { getColor } from '../../../helpers/theme'
import { LabelElement, ContentFlex, QuestionIcon } from './styled'

export interface LabelProps {
  value: React.ReactNode
  help?: boolean
  helpValue?: string
  role?: string
}

const Label = ({ value, help, helpValue, role }: LabelProps) => {
  return (
    <ContentFlex role={role}>
      <LabelElement className="translate">{value}</LabelElement>
      {help && helpValue && (
        <Tooltip
          title={helpValue}
          placement="right-start"
          styles={{
            color: getColor('white'),
          }}
        >
          <QuestionIcon />
        </Tooltip>
      )}
    </ContentFlex>
  )
}

export default memo(Label)
