import React from 'react';

import {
  Text,
  Illustration,
  Label,
  Input
} from '../../../components/Forms'

import formStepImage from 'assets/images/create_projectstep3.png'

import { ContentImage, Img } from './styled'

interface FormStepProps {
  useFormContext: any;
}

const FormStep = (props: FormStepProps) => {
  const {
    register,
    errors,
  } = props.useFormContext()

  return (<>
    <Text
      title={`Your tasks become Devopness modules, and it's time to define your project name`}
      subTitle={`
        His routine work toward infrastructure turns into modules within the
        Devopness system in which help manage and optimize every process of these demands routine.
      `}
    />
    <Illustration>
      <ContentImage>
        <Img height="120" src={formStepImage} />
      </ContentImage>
    </Illustration>
    <Label value='Project name' />
    <Input
      key='project_name'
      name='name'
      type='text'
      error={errors?.name}
      inputref={register({ required: true })}
    />
  </>)
}

export default FormStep;
