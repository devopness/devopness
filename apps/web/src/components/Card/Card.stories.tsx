// import React, { useState } from 'react'
// import { storiesOf } from '@storybook/react'
// import {
//   number,
//   text,
//   withKnobs,
//   color,
//   select,
//   boolean,
//   button,
// } from '@storybook/addon-knobs'
// import { action } from '@storybook/addon-actions'

// import Container from '../Forms/Container'
// import Card from './'
// import CardLoading from './Loading'

// const Default = () => {
//   const options: Record<string, string> = {
//     Server: 'server',
//     Environments: 'cubes',
//     Cronjobs: 'alarmOn',
//     SSHKeys: 'key',
//     Networks: 'security',
//     Services: 'fillGearFill',
//     Applicaations: 'devices',
//     Daemons: 'eye2Line',
//   }

//   const [titleText, setTitleText] = useState('Example Network Rules')
//   const [subtitleText, setSubtitleText] = useState('Updated July 15, 2020')
//   const title = text('Title', 'Example Network Rules')
//   const subtitle = text('Subtitle', 'Updated July 15, 2020')
//   const handleChangetext = () => {
//     setTitleText(title)
//     setSubtitleText(subtitle)
//   }
//   button('Change text', handleChangetext)
//   const showIndicator = boolean('Show Indicator', true)
//   const indicator = number('Indicator', 3)
//   const headerBackgroundColor = color('Header Background Color', '#FFF')
//   const headerBorderBottomColor = color('Header Border Bottom Color', '#FFF')
//   const avatarWrapperBackgroundColor = color(
//     'Avatar Background Color',
//     '#FFC03B'
//   )
//   const icon = select('Icon', Object.keys(options), 'Networks')
//   const showActionButton = boolean('Show Action Button', true)
//   const showViewButton = boolean('Show View Button', true)
//   const showLoadingSkeleton = boolean('Show loading skeleton', false)

//   return (
//     <Container>
//       {showLoadingSkeleton ? (
//         <CardLoading />
//       ) : (
//         <Card
//           title={titleText}
//           subtitle={subtitleText}
//           indicator={indicator}
//           headerBackgroundColor={headerBackgroundColor}
//           headerBorderBottomColor={headerBorderBottomColor}
//           avatarWrapperBackgroundColor={avatarWrapperBackgroundColor}
//           icon={options[icon]}
//           onClickView={action('View Clicked')}
//           onClickAction={action('Add Clicked')}
//           showIndicator={showIndicator}
//           showActionButton={showActionButton}
//           showViewButton={showViewButton}
//           actionButton={select('Action Button', ['add', 'edit'], 'add')}
//         />
//       )}
//     </Container>
//   )
// }

// const Loading = () => (
//   <Container>
//     <CardLoading />
//   </Container>
// )

// storiesOf('Components/Card', module)
//   .addDecorator(withKnobs)
//   .add('Default', () => <Default />)
//   .add('Loading', () => <Loading />)
export {}
