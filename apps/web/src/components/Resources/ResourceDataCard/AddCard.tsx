import React from 'react'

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
}

const ResourceDataCardAdd: React.FC<ResourceDataCardAddProps> = ({
  resourceType,
  onClick,
  actionType,
}) => {
  return (
    <AddCardContainer
      onClick={onClick}
      type="button"
      aria-label={`${actionType} ${resourceType}`}
    >
      <AddCardInner>
        <PlusIconWrapper aria-hidden="true">+</PlusIconWrapper>
        <AddCardLabel>{`${actionType} ${resourceType}`}</AddCardLabel>
      </AddCardInner>
    </AddCardContainer>
  )
}

export default ResourceDataCardAdd
