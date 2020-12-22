import React, { CSSProperties } from 'react';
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
} from './styled'
import Tooltip from '../../app/components/core/Tooltip'
import Button, {ButtonType} from '../Button'

export type CardType = "project" | "Default" | string

interface CardProps{
    title: string;
    indicator?:number;
    subtitle?:string;
    showActionButton?: boolean;
    showViewButton?: boolean;
    color:string | any;
    icon?:JSX.Element;
    onCLickView?: (props:any) => void;
    onClickAction?: (props:any) => void;
    cardType?: CardType;
}

export const Card = (props: CardProps)=>{

    const IconElement = React.createElement(props.icon?.type, {size: 24, color: 'white'})

    const firstLetterIcon = props.title.charAt(0).toUpperCase()
    const LetterIcon = React.createElement('span',{style:{fontSize:'23px',fontWeight:700, fontFamily:'Roboto', color:'#2E374E'}, children:firstLetterIcon})

    return(
        <Container>
            <Header type={props.cardType} color={props.color}>
                <Grid>
                    <IconWrapper style={{backgroundColor: props.color, borderRadius:'5px'}}>
                        {(props.cardType === 'project') ? LetterIcon : IconElement}
                    </IconWrapper>
                    <div style={{color:'#2E374E'}}>
                      <Tooltip styles={{}} disabled={false} onlyWithEllipsisPoints={true} title={props.title} simpleText>
                          <Title>
                              {props.title}
                          </Title>
                      </Tooltip>
                    </div>
                    <Indicator type={props.cardType}>
                        {(props.indicator !== undefined && props.indicator < 100 ) ? props.indicator : '+99'}
                    </Indicator>
                    <Tooltip styles={{}} disabled={false} onlyWithEllipsisPoints={true} title={props.subtitle} simpleText>
                        <Subtitle>
                            {props.subtitle}
                        </Subtitle>
                    </Tooltip>
                </Grid>
            </Header>
            <Footer>

                <Tooltip styles={{}} disabled={false} onlyWithEllipsisPoints={false} title="Add" simpleText>
                    <IconAdd
                        size={20}
                        color="#9198A5"
                        style={{
                            display: `${(props.showActionButton !== false) ? 'block' : 'none'}`
                        }}
                        onClick={props.onClickAction}
                    />
                </Tooltip>
                {(props.showViewButton !== false) &&
                <Button
                    noMargin={true}
                    buttonType={ButtonType.Borderless}
                    onClick={props.onCLickView}>
                    VIEW
                </Button>
                }
            </Footer>
        </Container>
    )
}
