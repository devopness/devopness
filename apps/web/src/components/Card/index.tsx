import React from 'react'

import {
  Container,
  AvatarWrapper,
  Title,
  Indicator,
  Subtitle,
  Header,
  Footer,
  Grid,
  EllipsisColor,
  LetterAvatar,
  IconContent,
} from './styled'
import Button, { ButtonType } from 'src/components/Button'
import Link from 'src/components/Link'
import Tooltip from 'src/components/Tooltip'
import type { IconType } from 'src/helpers/iconLoader'
import iconLoader from 'src/helpers/iconLoader'
import { getColor } from 'src/helpers/theme'

interface CardProps {
  id?: string
  title: string
  titleProps?: Pick<React.HTMLProps<HTMLSpanElement>, 'style'>
  avatarWrapperBackgroundColor: string
  headerBackgroundColor?: string
  headerBorderBottomColor?: string
  indicator?: number | React.ReactNode
  indicatorColor?: string
  subtitle?: string
  showIndicator?: boolean
  showActionButton?: boolean
  showViewButton?: boolean
  icon?: IconType
  viewUrl?: string
  actionButtonUrl?: string
  hideSubtitle?: boolean
  actionButton?: IconType
  actionButtonTooltip?: string
}

function handleIndicator(indicator: CardProps['indicator']) {
  if (indicator === undefined) return undefined

  if (typeof indicator === 'number' && indicator > 99) return '+99'

  return indicator
}

function Card(props: CardProps) {
  return (
    <Container id={props.id}>
      <Header
        headerBackgroundColor={props.headerBackgroundColor}
        headerBorderBottomColor={props.headerBorderBottomColor}
      >
        <Link
          to={props.viewUrl}
          style={{
            width: '100%',
          }}
          hideUnderline
          hideUnderlineOnHover
        >
          <Grid singleLineGrid={props.hideSubtitle}>
            <AvatarWrapper
              avatarWrapperBackgroundColor={props.avatarWrapperBackgroundColor}
            >
              {props.icon ? (
                iconLoader(props.icon, 23, getColor('white'))
              ) : (
                <LetterAvatar>
                  {props.title.charAt(0).toUpperCase()}
                </LetterAvatar>
              )}
            </AvatarWrapper>
            <EllipsisColor>
              <Tooltip
                title={props.title}
                enableOnlyWithEllipsisPoints
              >
                <Title {...props.titleProps}>{props.title}</Title>
              </Tooltip>
            </EllipsisColor>
            <Indicator
              color={props.indicatorColor}
              visible={props.showIndicator}
            >
              {handleIndicator(props.indicator)}
            </Indicator>
            <Tooltip
              title={`${props.subtitle}`}
              enableOnlyWithEllipsisPoints
            >
              <Subtitle>{props.subtitle}</Subtitle>
            </Tooltip>
          </Grid>
        </Link>
      </Header>
      <Footer showActionButton={props.showActionButton}>
        {props.showActionButton && (
          <Tooltip
            title={props.actionButtonTooltip || props.actionButton || ''}
          >
            <IconContent visible={!!props.showActionButton}>
              <Link to={props.actionButtonUrl}>
                {iconLoader(props.actionButton, 20, getColor('gray.615'))}
              </Link>
            </IconContent>
          </Tooltip>
        )}

        {props.showViewButton && (
          <Link to={props.viewUrl}>
            <Button
              noMargin
              buttonType={ButtonType.Borderless}
            >
              VIEW
            </Button>
          </Link>
        )}
      </Footer>
    </Container>
  )
}

export default Card
export type { CardProps }
