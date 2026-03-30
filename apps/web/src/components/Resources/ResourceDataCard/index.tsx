import React, { useState } from 'react'
import { iconLoader } from '@devopness/ui-react'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import NavigationLink from 'src/components/NavigationLink'
import ConditionalComponent from 'src/helpers/ConditionalComponent'
import { getColor, getMiniCardBackground } from 'src/helpers/theme'
import { getTextContent } from 'src/utils/getTextContent'

import {
  CardBodyContent,
  CardBodyInner,
  CardBodyWrapper,
  CardFooter,
  CardFooterLabel,
  CardHeader,
  CardWrapper,
  DataLabel,
  DataRow,
  DataValue,
  ExpandIconWrapper,
  HeaderContent,
  HeaderLabel,
  InfoGroup,
  PrefixContainer,
  Title,
} from './styled'

type ResourceIconName = Parameters<typeof iconLoader>[0]

export interface ResourceDataCardItem {
  label: React.ReactNode
  value: React.ReactNode
  icon?: ResourceIconName
  isUrl?: boolean
  url?: string
  isExternalUrl?: boolean
}

export interface ResourceDataCardProps {
  /**
   * The primary title of the card (e.g., Resource Name).
   */
  title: React.ReactNode

  /**
   * Optional label displayed above the title in the header.
   */
  headerLabel?: React.ReactNode

  /**
   * Optional icon, avatar or status node rendered before the title.
   */
  prefixNode?: React.ReactNode

  /**
   * The fields/data associated with this resource.
   */
  items?: ResourceDataCardItem[]

  /**
   * Optional actions node (usually buttons like Edit, Delete, Run)
   */
  actions?: React.ReactNode

  /**
   * Initial expanded state
   */
  defaultExpanded?: boolean

  /**
   * Optional background color for the prefix node/avatar
   */
  prefixBackgroundColor?: string

  /**
   * Href for the persistent footer "VIEW DETAILS" button.
   * If provided, a footer strip is rendered at the bottom of the card.
   */
  viewDetailsHref?: string

  /**
   * Label for the footer link. Defaults to "View Details".
   */
  viewDetailsLabel?: string
}

const getResourceCardAvatar = (name: string) => {
  const titleText = getTextContent(name)
  const nameHash = titleText
    .split('')
    .reduce((sum: number, char: string) => sum + char.charCodeAt(0), 0)

  return {
    prefixNode: titleText.charAt(0).toUpperCase(),
    prefixBackgroundColor: getMiniCardBackground(nameHash),
  }
}

const ResourceDataCard: React.FC<ResourceDataCardProps> = ({
  title,
  headerLabel,
  prefixNode,
  items,
  actions,
  defaultExpanded = false,
  prefixBackgroundColor,
  viewDetailsHref,
  viewDetailsLabel = 'View Details',
}) => {
  const [
    isExpanded,
    setIsExpanded,
  ] = useState(defaultExpanded)

  const hasContent = (items && items.length > 0) || Boolean(actions)
  const hasFooter = Boolean(viewDetailsHref)

  return (
    <CardWrapper>
      <CardHeader
        type="button"
        onClick={() => {
          if (hasContent) {
            setIsExpanded(!isExpanded)
          }
        }}
        aria-expanded={isExpanded}
        disabled={!hasContent}
      >
        <HeaderContent>
          <ConditionalComponent condition={Boolean(prefixNode)}>
            <PrefixContainer $backgroundColor={prefixBackgroundColor}>
              {prefixNode}
            </PrefixContainer>
          </ConditionalComponent>
          <InfoGroup>
            <ConditionalComponent condition={Boolean(headerLabel)}>
              <HeaderLabel>{headerLabel}</HeaderLabel>
            </ConditionalComponent>
            <Title>{title}</Title>
          </InfoGroup>
        </HeaderContent>
        <ConditionalComponent condition={hasContent}>
          <ExpandIconWrapper $isExpanded={isExpanded}>
            <ExpandMoreIcon />
          </ExpandIconWrapper>
        </ConditionalComponent>
      </CardHeader>

      <ConditionalComponent condition={hasContent}>
        <CardBodyWrapper $isExpanded={isExpanded}>
          <CardBodyContent>
            <CardBodyInner>
              {items?.map((item, index) => (
                <DataRow key={`data-row-${index}`}>
                  <ConditionalComponent condition={Boolean(item.label)}>
                    <DataLabel>{item.label}</DataLabel>
                  </ConditionalComponent>
                  <DataValue>
                    <ConditionalComponent condition={Boolean(item.icon)}>
                      {iconLoader(item.icon as any, 20, getColor('gray.600'))}
                    </ConditionalComponent>
                    {item.isUrl && item.url ? (
                      <NavigationLink
                        to={item.url}
                        isExternalUrl={item.isExternalUrl}
                        style={{ fontSize: '13px' }}
                      >
                        {item.value}
                      </NavigationLink>
                    ) : (
                      item.value
                    )}
                  </DataValue>
                </DataRow>
              ))}
              <ConditionalComponent condition={Boolean(actions)}>
                {actions}
              </ConditionalComponent>
            </CardBodyInner>
          </CardBodyContent>
        </CardBodyWrapper>
      </ConditionalComponent>

      <ConditionalComponent condition={hasFooter}>
        <CardFooter
          $showUnderline={false}
          $showUnderlineOnHover
          to={viewDetailsHref as string}
        >
          <CardFooterLabel>{viewDetailsLabel}</CardFooterLabel>
        </CardFooter>
      </ConditionalComponent>
    </CardWrapper>
  )
}

export { getResourceCardAvatar, ResourceDataCard }
