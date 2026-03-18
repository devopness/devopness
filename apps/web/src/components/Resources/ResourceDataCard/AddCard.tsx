import React from 'react'

import {
  AddCardContainer,
  AddCardInner,
  AddCardLabel,
  PlusIconWrapper,
} from './AddCard.style'

export interface ResourceDataCardAddProps {
  resourceType: string
  onClick?: () => void
}

const ResourceDataCardAdd: React.FC<ResourceDataCardAddProps> = ({
  resourceType,
  onClick,
}) => {
  return (
    <AddCardContainer
      onClick={onClick}
      type="button"
      aria-label={`Add ${resourceType}`}
    >
      <AddCardInner>
        <PlusIconWrapper aria-hidden="true">+</PlusIconWrapper>
        <AddCardLabel>Add {resourceType}</AddCardLabel>
      </AddCardInner>
    </AddCardContainer>
  )
}

export default ResourceDataCardAdd
