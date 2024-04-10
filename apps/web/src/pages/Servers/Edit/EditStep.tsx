import React from 'react'
import type { Validate } from 'react-hook-form'
import { useFormContext } from 'react-hook-form'

import { Input, Label, Text } from 'src/components/Forms'
import type useServer from 'src/services/hooks/server'

const validateMaxParallelActions: Validate = (value) => {
  const minValue = 0
  const maxValue = 65535
  const parsedValue = Number(value || 0)
  const notInteger = !Number.isInteger(parsedValue)

  if (parsedValue < minValue) {
    return `Value must be greater than or equal to ${minValue}`
  }
  if (parsedValue > maxValue) {
    return `Value must be less than or equal to ${maxValue}`
  }
  if (notInteger) {
    return 'Value must be an integer'
  }
  return true
}

interface EditStepFormData {
  hostname: string
  ip_address: string
  ssh_port: number
  max_parallel_actions: number
}

type EditStepProps = {
  server: ReturnType<typeof useServer>['data']
}

function EditStep({ server }: EditStepProps) {
  const { register, errors } = useFormContext<EditStepFormData>()

  return (
    <>
      <Text
        title="Edit server settings"
        subTitle="
        Here you can update your server connection details and resource consumption. 
        For example: if the server was stopped without a static IP address attached 
        to it, the IP address may have changed in the cloud provider. To make sure the 
        new IP address and SSH port are reachable, and refer to this same server, 
        Devopness will attempt to connect to the server using the new IP address and 
        SSH port and validate if the server's current hostname is the same as previous hostname.
        "
      />
      <Label
        value="Hostname"
        help
        helpValue="
            The hostname of the server when originally connected with Devopness.            
          "
      />
      <Input
        name="hostname"
        type="text"
        error={errors?.hostname}
        inputref={register({ required: true })}
        defaultValue={server?.hostname}
        readOnly
      />
      <Label
        value="IP Address"
        help
        helpValue="The server's public IP address"
      />
      <Input
        name="ip_address"
        type="text"
        error={errors?.ip_address}
        inputref={register({ required: true })}
        defaultValue={server?.ip_address}
      />
      <Label
        value="SSH Port"
        help
        helpValue="
            The network port number on which the SSH Linux service
            listens for incoming SSH connections to this server.
            By default, SSH servers listen on port 22.
        "
      />
      <Input
        name="ssh_port"
        type="number"
        removeArrows
        error={errors?.ssh_port}
        inputref={register({ required: true })}
        readOnly={server?.provider_name !== 'self-hosted'}
        defaultValue={server?.ssh_port}
      />

      <Label
        value="Max parallel actions"
        help
        helpValue="Maximum number of actions that can run in parallel on this server through Devopness pipelines.
          '0' means no limit of simultaneous actions.
          '1' means a single action will be started at a time to run on this server, and other actions triggered in parallel will wait on a queue"
      />
      <Input
        type="number"
        name="max_parallel_actions"
        min={0}
        max={65535}
        // TODO: define `max_parallel_actions` initial value considering:
        // 1) `server:check_provisioned` depends of `server:add` be started to
        // work therefore `max_parallel_actions: 1` sometimes cause 
        // `check_provisioned` to fail or at least retry automatically in the 
        // background, taking longer than needed.
        // 
        // 2) Devopness might no longer support `nano` cloud VM instances, as 
        // they're oftenly fail to complete server setup, for being too 
        // limited in resources, and `nano` instances usually cannot handle 
        // more than 1 action at a time.
        // 
        // 3) Change the number of `max_parallel_actions` for a server could
        // become a feature of our premium plans, as more actions running
        // consume more resoures of Devopness own infra and also can lead
        // to more users requesting support, increasing our operation 
        // costs and hence it's fair to charge for that.
        // 
        // For now, until we have a clear definition on the above topics
        // `max_parallel_actions: 2`, to prevent `check_provisioned`
        // from slowing down the server setup process.
        defaultValue={server?.max_parallel_actions ?? 2}
        placeholder="0 (Unlimited), 1 (an action at a time) ... "
        error={errors?.max_parallel_actions}
        inputref={register({ validate: validateMaxParallelActions })}
      />
    </>
  )
}

export type { EditStepFormData }
export { EditStep }
