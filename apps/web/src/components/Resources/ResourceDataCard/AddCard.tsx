import React from 'react'
import { Tooltip } from '@devopness/ui-react'

import {
  AddCardContainer,
  AddCardInner,
  AddCardLabel,
  PlusIconWrapper,
} from './AddCard.style'

export interface ResourceDataCardAddProps {
  actionType: string
  resourceType: string
  onClick?: () => void
  disabled?: boolean
  disabledTooltip?: string
}

const ResourceDataCardAdd: React.FC<ResourceDataCardAddProps> = ({
  resourceType,
  onClick,
  actionType,
  disabled,
  disabledTooltip,
}) => {
  return (
    <Tooltip
      title={disabledTooltip ?? ''}
      disableHoverListener={!disabled || !disabledTooltip}
    >
      <AddCardContainer
        onClick={disabled ? undefined : onClick}
        type="button"
        aria-label={`${actionType} ${resourceType}`}
        aria-disabled={disabled}
        $disabled={disabled}
      >
        <AddCardInner $disabled={disabled}>
          <PlusIconWrapper aria-hidden="true">+</PlusIconWrapper>
          <AddCardLabel>{`${actionType} ${resourceType}`}</AddCardLabel>
        </AddCardInner>
      </AddCardContainer>
    </Tooltip>
  )
}

export default ResourceDataCardAdd
