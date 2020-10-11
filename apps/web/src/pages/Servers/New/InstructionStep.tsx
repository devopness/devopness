import React from 'react'

import instructionStepImage from 'assets/images/create_serverstep1.png'

import { Text, Illustration } from '../../../components/Forms'

import { Img } from './styled'

interface InstructionStepProps {
  useFormContext: any;
}

const InstructionStep = (props: InstructionStepProps) => {
  return (
    <>
      <Text
        title='Before starting you will need a new server, but why?'
        subTitle={`
          Every action you will perform, must be somewhere, preferably on a
          new server, because the settings that we install can override any existing
          and cause damage to your old machine.
        `}
      />
      <Illustration>
        <Img src={instructionStepImage} />
      </Illustration>
    </>
  )
}

export default InstructionStep
