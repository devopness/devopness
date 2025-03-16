import React from 'react'

import type { Color, IconProps, TooltipProps } from '@devopness/ui-react'
import { Button, IconComponent as Icon, Tooltip } from '@devopness/ui-react'

import {
  StyledAvatar,
  StyledContainer,
  StyledFooter,
  StyledFooterLabel,
  StyledHeader,
  StyledIndicator,
  StyledLetterAvatar,
  StyledSubtitle,
  StyledTitle,
} from './styled'
import Link from 'src/components/Link'
import { isDefined } from 'src/utils/type-guards'

type CardProps = React.PropsWithChildren<{
  /**
   * Props for the avatar wrapper
   */
  avatarProps: {
    backgroundColor: Color
  }
  /**
   * Array of footer items to be rendered at the bottom of the card
   */
  footer?: {
    /**
     * Icon to display next to the label
     */
    icon?: IconProps['name'] | IconProps
    /**
     * Text to display in the footer item
     */
    label?:
      | string
      | {
          content: string
          style?: React.CSSProperties
        }
    /**
     * Tooltip text to show on hover
     */
    tooltip?: string | Omit<TooltipProps, 'children'>
    /**
     * URL to navigate to when footer item is clicked
     */
    url?: string
  }[]
  /**
   * Props for the header
   */
  headerProps?: {
    backgroundColor?: Color
    borderBottomColor?: Color
  }
  /**
   * Icon to display in the card
   */
  icon?: IconProps['name'] | IconProps
  /**
   * Unique identifier for the card
   */
  id?: string
  /**
   * Indicator to display in the card
   */
  indicator?: React.ReactNode
  /**
   * Subtitle to display in the card
   */
  subtitle?: string
  /**
   * Title to display in the card
   */
  title: string
  /**
   * Props for the title
   */
  titleProps?: Pick<React.HTMLProps<HTMLSpanElement>, 'style'>
  /**
   * URL to navigate to when card is clicked
   */
  url?: string
}>

/**
 * Renders an indicator for the card
 */
function Indicator({ indicator }: Pick<CardProps, 'indicator'>) {
  if (indicator === undefined) return undefined

  if (typeof indicator === 'number' && indicator > 99) {
    return <StyledIndicator>+99</StyledIndicator>
  }

  return <StyledIndicator>{indicator}</StyledIndicator>
}

const DEFAULT_ICON_COLOR = 'white' satisfies Color
const DEFAULT_FOOTER_ICON_COLOR = 'gray.615' satisfies Color
const DEFAULT_ICON_SIZE = 23

function Card({ children, ...props }: CardProps) {
  return (
    <StyledContainer id={props.id}>
      <Link
        hideUnderline
        hideUnderlineOnHover
        style={{
          display: 'block',
          marginRight: 'auto',
          width: '100%',
        }}
        to={props.url}
      >
        <StyledHeader
          data-testid="card-header"
          {...props.headerProps}
        >
          <StyledAvatar {...props.avatarProps}>
            {typeof props.icon === 'object' && (
              <Icon
                {...props.icon}
                color={props.icon.color ?? DEFAULT_ICON_COLOR}
                size={props.icon.size ?? DEFAULT_ICON_SIZE}
              />
            )}
            {typeof props.icon === 'string' && (
              <Icon
                name={props.icon}
                color={DEFAULT_ICON_COLOR}
                size={DEFAULT_ICON_SIZE}
              />
            )}
            {!props.icon && (
              <StyledLetterAvatar>
                {props.title.charAt(0).toUpperCase()}
              </StyledLetterAvatar>
            )}
          </StyledAvatar>
          <div>
            <Tooltip
              title={props.title}
              enableOnlyWithEllipsisPoints
            >
              <StyledTitle {...props.titleProps}>{props.title}</StyledTitle>
            </Tooltip>
            {props.subtitle && (
              <StyledSubtitle>{props.subtitle}</StyledSubtitle>
            )}
          </div>
          <Indicator indicator={props.indicator} />
        </StyledHeader>
      </Link>
      {children}
      <StyledFooter
        data-testid="card-footer"
        showBorder={isDefined(children)}
      >
        {props.footer?.map((footer) => (
          <Tooltip
            {...(typeof footer.tooltip === 'object'
              ? footer.tooltip
              : undefined)}
            title={
              typeof footer.tooltip === 'object'
                ? footer.tooltip.title
                : footer.tooltip
            }
          >
            <Link
              hideUnderline
              to={footer.url}
              style={{
                alignItems: 'center',
                display: 'flex',
                gap: '0.5rem',
                marginRight: 'auto',
              }}
            >
              {typeof footer.icon === 'object' && (
                <Icon
                  {...footer.icon}
                  color={footer.icon.color ?? DEFAULT_FOOTER_ICON_COLOR}
                />
              )}
              {typeof footer.icon === 'string' && (
                <Icon
                  name={footer.icon}
                  color={DEFAULT_FOOTER_ICON_COLOR}
                />
              )}
              <Button
                buttonType="borderless"
                noMargin
                noPadding
              >
                {typeof footer.label === 'object' && (
                  <StyledFooterLabel {...footer.label}>
                    {footer.label.content}
                  </StyledFooterLabel>
                )}
                {typeof footer.label === 'string' && (
                  <StyledFooterLabel>{footer.label}</StyledFooterLabel>
                )}
              </Button>
            </Link>
          </Tooltip>
        ))}
      </StyledFooter>
    </StyledContainer>
  )
}

export default Card
export type { CardProps }
export { Card }
