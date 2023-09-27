import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'

import type { SdkExceptions, SdkModels } from '@devopness/sdk-js'

import {
  Input,
  Label,
  Container,
  Text,
  Button,
  Alert,
} from '../../../components/Forms'
import useFormError from '../../../hooks/useFormError'
import { ProvidersAcronym } from '../New/New.types'
import { GridButtons, CancelButton, ConfirmButton } from './styled'
import useLocation from 'src/hooks/useLocation'
import useServer from 'src/services/hooks/server'
import int from 'src/utils/int'

interface FormProps {
  hostname: string
  ip_address: string
  ssh_port: number
  maxParallelActions: number
}
type EditProps = {
  serverId: string
}
function Edit({ serverId }: EditProps) {
  const { navigate } = useLocation()
  const {
    data,
    error: serverError,
    isLoading: loading,
    update,
  } = useServer(int(serverId))
  const notSelfHosted = !(data?.provider_name === ProvidersAcronym.SELF_HOSTED)

  const { register, handleSubmit, errors, setValue, setError, getValues } =
    useForm()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(serverError, setError, fieldList)

  const handleDisplayAlertError = (error: SdkExceptions.ErrorResponseData) => {
    if (error && error.message) {
      return (
        <Alert
          type="error"
          alertDescription={error.message}
        />
      )
    }
  }

  const handleSetFormValues = (openedServerData: SdkModels.Server) => {
    setValue('hostname', openedServerData.hostname)
    setValue('ip_address', openedServerData.ip_address)
    setValue('ssh_port', openedServerData.ssh_port)
    setValue('maxParallelActions', openedServerData.max_parallel_actions)
  }

  const onSubmit = (newData: FormProps) => {
    if (data) {
      const serverUpdate: SdkModels.ServerUpdate = {
        id: data.id,
        ip_address: notSelfHosted ? undefined : newData.ip_address,
        ssh_port: notSelfHosted ? undefined : Number(newData.ssh_port),
        max_parallel_actions: Number(newData.maxParallelActions),
      }
      update(data.id, serverUpdate)
    }
  }

  const onCancel = () => {
    navigate('../')
  }

  useEffect(() => {
    if (data !== undefined) {
      handleSetFormValues(data)
    }
  }, [
    data,
  ])

  return (
    <Container noTopMargin>
      {serverError && handleDisplayAlertError(serverError)}
      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title="Edit the settings of this server"
          subTitle={`
            If you changed the IP or port used to connect via SSH to this servers Devopness will
            need to know the new configuration in order to still operating in this server. Also, you can change how many
            actions can be executed in parallel in this server.
          `}
        />
        <Label
          value="Hostname"
          help
          helpValue={`
            To prevent mistakes in the redefinition, Devopness will connect  in the new IP to
            validate if you are changing to the same hostname from before.
          `}
        />
        <Input
          name="hostname"
          type="text"
          error={errors?.hostname}
          inputref={register({ required: true })}
          readOnly
        />
        <Label value="IP Address" />
        <Input
          name="ip_address"
          type="text"
          error={errors?.ip_address}
          inputref={register({ required: true })}
          readOnly={notSelfHosted}
        />
        <Label value="SSH Port" />
        <Input
          name="ssh_port"
          type="number"
          removeArrows
          error={errors?.ssh_port}
          inputref={register({ required: true })}
          readOnly={notSelfHosted}
        />
        <Label value="Max parallel actions" />
        <Input
          name="maxParallelActions"
          type="number"
          min={0}
          max={65535}
          placeholder="0 (Unlimited)"
          error={errors?.maxParallelActions}
          inputref={register({ required: true })}
        />

        <GridButtons>
          <CancelButton>
            <Button
              type="button"
              disabled={loading}
              buttonType="outlinedSecondary"
              onClick={onCancel}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type="submit"
              disabled={loading}
              loading={loading}
            >
              CONFIRM
            </Button>
          </ConfirmButton>
        </GridButtons>
      </form>
    </Container>
  )
}

export default Edit
