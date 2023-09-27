import React, { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import connectStepImage from '../../../assets/images/ssh-key_devopness_connect.png'
import {
  Input,
  Text,
  Label,
  TextArea,
  Illustration,
} from '../../../components/Forms'
import { Img } from './styled'
import { useSSHKeys } from 'src/app/redux/ssh-keys'

const BuildingStep = () => {
  const { register, errors, setValue } = useFormContext()
  const { openedSSHKey } = useSSHKeys()

  const handleSetFormValues = (openedSSHKey: SdkModels.SshKey) => {
    setValue('name', openedSSHKey.name)
  }

  useEffect(() => {
    if (openedSSHKey.data !== null) {
      handleSetFormValues(openedSSHKey.data)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    openedSSHKey.data,
  ])

  return (
    <>
      <Text
        title={`Simple and centralized management of your team's SSH access`}
        subTitle={`
        With Devopness, you can manage the SSH keys
        in an uncomplicated way by adding or removing users
        access to one or many servers with a single action.
      `}
      />

      <Illustration>
        <Img
          src={connectStepImage}
          alt="SSH keys connect"
          loading="lazy"
        />
      </Illustration>

      <Label value="Name" />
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
        “Devopness is working to support the most populars
        cryptosystem keys types, for now we are are supporting RSA and DSA.”
      `}
      />
      <TextArea
        type="text"
        key="public_key"
        name="public_key"
        placeholder="Add your public key"
        value="The public SSH key is hidden for security reasons"
        error={errors?.public_key}
        inputref={register({ required: true })}
        readOnly
      />

      <Label
        value="To OS user"
        help
        helpValue="Your SSH login is done through your keys using the OS user devopness."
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
