import React, { useRef } from 'react'
import { Tooltip } from '@devopness/ui-react'
import moment from 'moment'
import { getMiniCardBackground } from 'src/helpers/theme'
import { useIsOverflowing } from 'src/hooks/useIsOverflowing'

import {
  Avatar,
  CardContainer,
  CardInner,
  Header,
  Meta,
  MetaGroup,
  Name,
} from './ResourceCard.style'

export interface ResourceCardProps {
  name: string
  organization?: string
  /** Raw date (ISO string or Date); displayed as relative time (e.g. "5 minutes ago") */
  createdAt?: string
  onClick?: () => void
  /** Enable dynamic background colors based on name hash (used for projects/organizations without specific icons) */
  useDynamicColor?: boolean
}

const ResourceCard: React.FC<ResourceCardProps> = ({
  name,
  organization,
  createdAt,
  onClick,
  useDynamicColor = false,
}) => {
  const nameRef = useRef<HTMLSpanElement>(null)
  const isOverflowing = useIsOverflowing(nameRef)

  const createdLabel = createdAt ? moment(createdAt).fromNow() : undefined

  // Calculate color hash from name if dynamic colors enabled (same as table view)
  const backgroundColor = useDynamicColor
    ? getMiniCardBackground(
        name.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0)
      )
    : undefined

  return (
    <CardContainer
      onClick={onClick}
      role="button"
      tabIndex={0}
    >
      <CardInner>
        <Header>
          <Avatar $backgroundColor={backgroundColor}>
            {name.charAt(0).toUpperCase()}
          </Avatar>
          <Tooltip
            title={name}
            disableHover={!isOverflowing}
          >
            <Name ref={nameRef}>{name}</Name>
          </Tooltip>
        </Header>
        {(organization || createdLabel) && (
          <MetaGroup>
            {organization && <Meta>Organization: {organization}</Meta>}
            {createdLabel && <Meta>Created: {createdLabel}</Meta>}
          </MetaGroup>
        )}
      </CardInner>
    </CardContainer>
  )
}

export default ResourceCard
