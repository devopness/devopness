import { number, text, withKnobs, color, select, boolean, button} from '@storybook/addon-knobs';
import React, { useState } from 'react';
import {Card} from './index'
import Container from '../Forms/Container'
import { FaCubes, FaServer} from 'react-icons/fa'
import { MdAlarmOn, MdDevices, MdSecurity } from 'react-icons/md';
import { GoKey } from 'react-icons/go';
import { BsGearFill } from 'react-icons/bs';
import { RiEye2Line } from 'react-icons/ri';
import { action } from '@storybook/addon-actions'


interface Map {
    [key: string]: any
}

export default {
    title: 'Card',
    component: Card,
    decorators: [withKnobs],
}

export const Default = ()=>{

    const options: Map = {
        Server: FaServer,
        Environments: FaCubes,
        Cronjobs: MdAlarmOn,
        SSHKeys: GoKey,
        Networks: MdSecurity,
        Services: BsGearFill,
        Applicaations: MdDevices,
        Daemons: RiEye2Line
    }
    const cardTypeOptions = {
      Default: 'default',
      project: 'project'
    }
    const [titleText, setTitleText] = useState('Example Network Rules')
    const [subtitleText, setSubtitleText] = useState('Updated July 15, 2020')
    const handleChangetext = () => {
      setTitleText(title)
      setSubtitleText(subtitle)
    }
    const title = text('Title', 'Example Network Rules')
    const subtitle = text('Subtitle', 'Updated July 15, 2020')
    button('Change text', handleChangetext)
    const indicator = number('Indicator', 3)
    const colors = color('Color', '#FFC03B' )
    const icon = select('Icon', Object.keys(options), 'Networks')
    const showActionButton = boolean('Show Action Button', true)
    const showViewButton = boolean('Show View Button', true)
    const cardType = select('Card Type', cardTypeOptions, 'default')

    return(
        <Container >
          <Card
            title={titleText}
            subtitle={subtitleText}
            indicator={indicator}
            color={colors}
            icon={React.createElement(options[icon],{})}
            onCLickView={action('View Clicked')}
            onClickAction={action('Add Clicked')}
            showActionButton={showActionButton}
            showViewButton={showViewButton}
            cardType={cardType}
          />
        </Container>
    )
}
