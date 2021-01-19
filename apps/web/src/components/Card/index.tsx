import React from 'react'
import {
  Container,
  IconWrapper,
  Title,
  Indicator,
  Subtitle,
  Header,
  Footer,
  Grid,
  IconAdd,
  EllipsisColor,
  createLetterIcon,
  createIconElement
} from './styled'
import Tooltip from '../Tooltip'
import Button, { ButtonType } from '../Button'

export type CardType = "project" | "Default" | string

interface CardProps{
    title: string;
    indicator?:number;
    subtitle?:string;
    showActionButton?: boolean;
    showViewButton?: boolean;
    color:string | any;
    icon?:JSX.Element;
    onClickView?: (props:any) => void;
    onClickAction?: (props:any) => void;
    cardType?: CardType;
    hideSubtitle?: boolean;
}

function Card (props: CardProps) {
  let IconElement = null

  if (props.icon?.type) {
    IconElement = createIconElement(props.icon?.type)
  }

  const firstLetterIcon = props.title.charAt(0).toUpperCase()
  const LetterIcon = createLetterIcon(firstLetterIcon)

  return (
    <Container>
      <Header type={props.cardType} color={props.color}>
        <Grid singleLineGrid={props.hideSubtitle}>
          <IconWrapper backgroundColor={props.color}>
            { (props.cardType === 'project' || IconElement === null) ? LetterIcon : IconElement }
          </IconWrapper>
          <EllipsisColor>
            <Tooltip title={props.title} enableOnlyWithEllipsisPoints>
              <Title>
                {props.title}
              </Title>
            </Tooltip>
          </EllipsisColor>
          <Indicator type={props.cardType}>
            {(props.indicator !== undefined && props.indicator < 100) ? props.indicator : '+99'}
          </Indicator>
          <Tooltip title={`${props.subtitle}`} enableOnlyWithEllipsisPoints>
            <Subtitle>
              {props.subtitle}
            </Subtitle>
          </Tooltip>
        </Grid>
      </Header>
      <Footer>

        <Tooltip title='add'>
          <IconAdd
            visible={props.showActionButton}
            onClick={props.onClickAction}
          />
        </Tooltip>
        {(props.showViewButton !== false) &&
        <Button
          noMargin
          buttonType={ButtonType.Borderless}
          onClick={props.onClickView}>
          VIEW
        </Button>
        }
      </Footer>
    </Container>
  )
}

export default Card
