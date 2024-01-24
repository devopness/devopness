import React from 'react'

import type { IconType } from '../../helpers/iconLoader'
import iconLoader from '../../helpers/iconLoader'
import { getColor } from '../../helpers/theme'
import Button, { ButtonType } from '../Button'
import Tooltip from '../Tooltip'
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

interface CardProps {
  id?: string
  title: string
  headerBackgroundColor?: string
  headerBorderBottomColor?: string
  avatarWrapperBackgroundColor: string
  indicator?: number
  subtitle?: string
  showIndicator?: boolean
  showActionButton?: boolean
  showViewButton?: boolean
  icon?: IconType
  onClickView?: (event: React.MouseEvent<HTMLButtonElement>) => void
  onClickAction?: (event: React.MouseEvent<HTMLButtonElement>) => void
  hideSubtitle?: boolean
  actionButton?: IconType
  actionButtonTooltip?: string
}

function Card(props: CardProps) {
  return (
    <Container id={props.id}>
      <Header
        headerBackgroundColor={props.headerBackgroundColor}
        headerBorderBottomColor={props.headerBorderBottomColor}
      >
        <Grid singleLineGrid={props.hideSubtitle}>
          <AvatarWrapper
            avatarWrapperBackgroundColor={props.avatarWrapperBackgroundColor}
          >
            {props.icon ? (
              iconLoader(props.icon, 23, getColor('white'))
            ) : (
              <LetterAvatar>{props.title.charAt(0).toUpperCase()}</LetterAvatar>
            )}
          </AvatarWrapper>
          <EllipsisColor>
            <Tooltip
              title={props.title}
              enableOnlyWithEllipsisPoints
            >
              <Title>{props.title}</Title>
            </Tooltip>
          </EllipsisColor>
          <Indicator visible={props.showIndicator}>
            {props.indicator !== undefined && props.indicator < 100
              ? props.indicator
              : '+99'}
          </Indicator>
          <Tooltip
            title={`${props.subtitle}`}
            enableOnlyWithEllipsisPoints
          >
            <Subtitle>{props.subtitle}</Subtitle>
          </Tooltip>
        </Grid>
      </Header>
      <Footer showActionButton={props.showActionButton}>
        {props.showActionButton && (
          <Tooltip
            title={props.actionButtonTooltip || props.actionButton || ''}
          >
            <IconContent
              visible={!!props.showActionButton}
              onClick={props.onClickAction}
            >
              {iconLoader(props.actionButton, 20, getColor('gray50'))}
            </IconContent>
          </Tooltip>
        )}

        {props.showViewButton && (
          <Button
            noMargin
            buttonType={ButtonType.Borderless}
            onClick={props.onClickView}
          >
            VIEW
          </Button>
        )}
      </Footer>
    </Container>
  )
}

export default Card
export type { CardProps }
