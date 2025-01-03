import React from 'react'

import instructionStepImage from 'assets/images/create_setupstep1.png'

import { Text, Illustration } from '../../../components/Forms'
import { Alert } from '@devopness/ui-react'
import { Img, ContentImage } from './styled'

const InstructionStep = () => {
  return (
    <>
      <Alert
        type="warning"
        alertDescription={`
          Devopness does not install any type of service that runs in the background,
          and will only access your server when you request it. When connecting the
          command will start the installation process
        `}
      />
      <Text
        title="We leave your server ready for your project to start"
        subTitle={`
          We help you spend less time on complex configurations that require
          a lot of research and understanding to run on your machine.
        `}
      />
      <Illustration>
        <ContentImage>
          <Img src={instructionStepImage} />
        </ContentImage>
      </Illustration>
    </>
  )
}

export default InstructionStep
