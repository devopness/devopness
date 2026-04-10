import React from 'react'
import { iconLoader } from '@devopness/ui-react'

import {
  AddCardContainer,
  AddCardInner,
  AddCardLabel,
  PlusIconWrapper,
} from './AddCard.style'

export interface ResourceDataCardLinkProps {
  resourceType: string
  onClick?: () => void
}

const ResourceDataCardLink: React.FC<ResourceDataCardLinkProps> = ({
  resourceType,
  onClick,
}) => {
  return (
    <AddCardContainer
      onClick={onClick}
      type="button"
      aria-label={`Link ${resourceType}`}
    >
      <AddCardInner>
        <PlusIconWrapper aria-hidden="true">
          {iconLoader('link', 20)}
        </PlusIconWrapper>
        <AddCardLabel>{`Link ${resourceType}`}</AddCardLabel>
      </AddCardInner>
    </AddCardContainer>
  )
}

export default ResourceDataCardLink
