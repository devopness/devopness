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
import Tooltip from '../Tooltip'
import Button, { ButtonType } from '../Button'
import iconLoader from '../../helpers/iconLoader'
import { getColor } from '../../helpers/theme'

export interface CardProps {
  title: string
  headerBackgroundColor?: string
  headerBorderBottomColor?: string
  avatarWrapperBackgroundColor: string
  indicator?: number
  subtitle?: string
  showIndicator?: boolean
  showActionButton?: boolean
  showViewButton?: boolean
  icon?: string
  onClickView?: (event: React.MouseEvent<HTMLButtonElement>) => void
  onClickAction?: (event: React.MouseEvent<HTMLButtonElement>) => void
  hideSubtitle?: boolean
  actionButton?: string
}

const Card = (props: CardProps) => (
  <Container>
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
          <Tooltip title={props.title} enableOnlyWithEllipsisPoints>
            <Title>{props.title}</Title>
          </Tooltip>
        </EllipsisColor>
        <Indicator visible={props.showIndicator}>
          {props.indicator !== undefined && props.indicator < 100
            ? props.indicator
            : '+99'}
        </Indicator>
        <Tooltip title={`${props.subtitle}`} enableOnlyWithEllipsisPoints>
          <Subtitle>{props.subtitle}</Subtitle>
        </Tooltip>
      </Grid>
    </Header>
    <Footer>
      <Tooltip title={props.actionButton === 'edit' ? 'Edit' : 'Add'}>
        <IconContent
          visible={props.showActionButton || false}
          onClick={props.onClickAction}
        >
          {props.actionButton === 'edit'
            ? iconLoader('edit', 13, getColor('gray50'))
            : iconLoader('add', 20, getColor('gray50'))}
        </IconContent>
      </Tooltip>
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

export default Card
