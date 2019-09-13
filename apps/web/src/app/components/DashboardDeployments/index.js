import React from 'react'

import coloredLogo from 'assets/images/logo_devopness_alfa.png'

import {
  Section,
  NoState,
} from './styled'

const DashboardDeployments = () => (
  <Section title='Deployments'>
    <NoState
      src={coloredLogo}
      text='Start working on your project!'
      buttonText='Start Now'
      handleClick={console.log}
    />
  </Section>
)

export default DashboardDeployments
