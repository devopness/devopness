import {
  Input,
  Label,
  FormText,
  TextArea,
  Illustration,
} from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form-v7'
import { getImageAssetURLFor } from 'src/helpers/assets'
import type useSshKey from 'src/services/hooks/sshKey'
import { isDefined } from 'src/utils/typeGuards'

import { Img } from './styled'

type BuildingStepFormData = {
  name: string
  public_key: string
  to_os_user: 'devopness'
}

type BuildingStepProps = {
  sshKey: ReturnType<typeof useSshKey>['data']
}

const connectStepImage = getImageAssetURLFor('ssh-key_devopness_connect.png')

function BuildingStep({ sshKey }: BuildingStepProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<BuildingStepFormData>()

  // TextArea forwards its ref via `inputRef` instead of `ref`
  const { ref: publicKeyRef, ...publicKeyField } = register('public_key', {
    required: true,
  })

  return (
    <>
      <FormText
        title="Simple and centralized management of your team's SSH access"
        subTitle={`
          With Devopness, you can manage the SSH keys
          in an uncomplicated way by adding or removing users
          access to one or many servers with a single action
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
        placeholder="MacBook"
        error={errors?.name}
        {...register('name', {
          required: true,
        })}
        defaultValue={sshKey?.name}
      />

      <Label
        value="Public SSH key"
        helpValue={`
          Devopness is working to support the most populars
          cryptosystem keys types, for now we are are
          supporting RSA and DSA
        `}
      />
      <TextArea
        key="public_key"
        {...publicKeyField}
        placeholder="Add your public key"
        readOnly={isDefined(sshKey)}
        defaultValue={
          isDefined(sshKey)
            ? 'The public SSH key is hidden for security reasons'
            : undefined
        }
        inputRef={publicKeyRef}
        error={errors?.public_key}
      />

      <Label
        value="To OS user"
        helpValue="Your SSH login is done through your keys using the OS user devopness"
      />
      <Input
        type="text"
        key="to_os_user"
        placeholder="devopness"
        error={errors?.to_os_user}
        {...register('to_os_user', {
          required: true,
        })}
        value="devopness"
        onChange={() => {}} // Suppress React warning - field is controlled but read-only
        readOnly
      />
    </>
  )
}

export { BuildingStep }
export type { BuildingStepFormData }
