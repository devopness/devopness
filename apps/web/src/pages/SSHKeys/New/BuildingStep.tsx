import React from 'react'
import { useFormContext } from 'react-hook-form'

import connectStepImage from '../../../assets/images/ssh-key_devopness_connect.png'
import {
  Input,
  Text,
  Label,
  TextArea,
  Illustration,
} from '../../../components/Forms'
import { Img } from './styled'
import { textDefinitions } from 'src/utils/text-definitions'

function BuildingStep() {
  const { register, errors } = useFormContext()

  return (
    <>
      <Text
        title={`Manage your team's SSH access`}
        subTitle={`
        Simplify the management of SSH keys by adding or removing
        users access to one or multiple servers with a single action using Devopness.
      `}
      />

      <Illustration>
        <Img
          src={connectStepImage}
          alt="SSH keys connect"
          loading="lazy"
        />
      </Illustration>

      <Label
        value="Name"
        help
        helpValue={textDefinitions.editableName('ssh key')}
      />
      <Input
        type="text"
        key="name"
        name="name"
        placeholder="Ex: MacBook"
        error={errors?.name}
        inputref={register({ required: true })}
      />

      <Label
        value="Public SSH key"
        help
        helpValue={`
        An SSH public key generated with one of the following supported algorithms: RSA or DSA.
      `}
      />
      <TextArea
        type="text"
        key="public_key"
        name="public_key"
        placeholder="Add your public key"
        error={errors?.public_key}
        inputref={register({ required: true })}
      />

      <Label
        value="To OS user"
        help
        helpValue="Linux user for SSH keys authentication. Current default: 'devopness'."
      />
      <Input
        type="text"
        name="to_os_user"
        key="to_os_user"
        placeholder="Ex: devopness"
        value="devopness"
        error={errors?.to_os_user}
        inputref={register({ required: true })}
        readOnly
      />
    </>
  )
}

export default BuildingStep
