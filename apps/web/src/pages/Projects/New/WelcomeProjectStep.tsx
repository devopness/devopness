import React from 'react'

import welcomeImage from 'assets/images/create_projectstep1.png'

import { Text, Illustration } from '../../../components/Forms'
import { Img } from './styled'

const WelcomeProjectStep = () => {
  return (
    <>
      <Text
        title="Devopness seeks to reduce all of its routine work"
        subTitle={`
        We assist in the configuration of servers for your applications,
        support in the organization of environments, implementation with
        Zero Downtime and other actions that are part of the life cycle of your application.
      `}
      />
      <Illustration>
        <Img src={welcomeImage} />
      </Illustration>
    </>
  )
}

export default WelcomeProjectStep
