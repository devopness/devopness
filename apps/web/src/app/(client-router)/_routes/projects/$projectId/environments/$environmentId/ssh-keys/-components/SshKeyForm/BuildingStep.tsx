import { Input, Label } from '@devopness/ui-react'
import { useFormContext } from 'react-hook-form'
import { Illustration, Text, TextArea } from 'src/components/Forms'
import { getImageAssetURLFor } from 'src/helpers/assets'
import type useSshKey from 'src/services/hooks/sshKey'
import { isDefined } from 'src/utils/type-guards'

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
  const { register, errors } = useFormContext<BuildingStepFormData>()

  return (
    <>
      <Text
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
        name="name"
        placeholder="MacBook"
        error={errors?.name}
        ref={register({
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
        type="text"
        key="public_key"
        name="public_key"
        placeholder="Add your public key"
        readOnly={isDefined(sshKey)}
        defaultValue={
          isDefined(sshKey)
            ? 'The public SSH key is hidden for security reasons'
            : undefined
        }
        inputref={register({
          required: true,
        })}
        error={errors?.public_key}
      />

      <Label
        value="To OS user"
        helpValue="Your SSH login is done through your keys using the OS user devopness"
      />
      <Input
        type="text"
        name="to_os_user"
        key="to_os_user"
        placeholder="devopness"
        value="devopness"
        onChange={() => {}} // Suppress React warning - field is controlled but read-only
        error={errors?.to_os_user}
        ref={register({
          required: true,
        })}
        readOnly
      />
    </>
  )
}

export { BuildingStep }
export type { BuildingStepFormData }
