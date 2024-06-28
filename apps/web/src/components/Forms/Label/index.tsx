import React from 'react'

import { LabelElement, ContentFlex, QuestionIcon } from './styled'
import Tooltip from 'src/components/Tooltip'
import { getColor } from 'src/helpers/theme'
import { isDefined, typedMemo } from 'src/utils/type-guards'

interface LabelProps {
  value: React.ReactNode
  /** @deprecated if helpValue is present help is considered true */
  help?: boolean
  helpValue?: string
  role?: string
  isOptional?: boolean
}

function Label({ value, helpValue, role, isOptional = false }: LabelProps) {
  const showHelp = isDefined(helpValue)

  return (
    <ContentFlex role={role}>
      <LabelElement className="translate">
        {value}
        {isOptional ? ' (Optional)' : ''}
      </LabelElement>
      {showHelp && (
        <Tooltip
          title={helpValue}
          placement="right-start"
          styles={{
            color: getColor('tailwind.white'),
          }}
          style={{
            height: '16px',
          }}
        >
          <QuestionIcon />
        </Tooltip>
      )}
    </ContentFlex>
  )
}

export type { LabelProps }
export default typedMemo(Label)
