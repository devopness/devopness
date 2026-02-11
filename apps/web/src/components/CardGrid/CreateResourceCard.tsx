import React from 'react'

import {
  CardContainer,
  CardInner,
  CreateIconWrapper,
  Label,
} from './CreateResourceCard.style'

export interface CreateResourceCardProps {
  resourceType: string
  onClick?: () => void
}

const CreateResourceCard: React.FC<CreateResourceCardProps> = ({
  resourceType,
  onClick,
}) => {
  return (
    <CardContainer
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      <CardInner>
        <CreateIconWrapper>+</CreateIconWrapper>
        <Label>Add {resourceType}</Label>
      </CardInner>
    </CardContainer>
  )
}

export default CreateResourceCard
