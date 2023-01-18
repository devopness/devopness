import React, { useEffect } from 'react'
import { SdkExceptions, SdkModels } from '@devopness/sdk-js'
import { useForm } from 'react-hook-form'

import { useServers } from '../../../redux/servers'
import useFormError from '../../../hooks/useFormError'
import { useNotifications } from '../../../hooks/notification'
import useLocation from 'src/hooks/useLocation'

import {
  Input,
  Label,
  Container,
  Text,
  Button,
  Alert,
} from '../../../components/Forms'

import { GridButtons, CancelButton, ConfirmButton } from './styled'

interface FormProps {
  hostname: string
  ip_address: string
  ssh_port: number
}

const Edit = () => {
  const { navigate } = useLocation()
  const { openedServer, updateServer } = useServers()

  const {
    register,
    handleSubmit,
    errors,
    setValue,
    setError,
    getValues,
  } = useForm()

  const { notifySuccess } = useNotifications()

  const fieldList: string[] = Object.keys(getValues())
  useFormError(openedServer.error, setError, fieldList)

  const handleDisplayAlertError = (error: SdkExceptions.ErrorResponseData) => {
    if (error.message) {
      return <Alert type="error" alertDescription={error.message} />
    }
  }

  const handleSetFormValues = (openedServerData: SdkModels.Server) => {
    setValue('hostname', openedServerData.hostname)
    setValue('ip_address', openedServerData.ip_address)
    setValue('ssh_port', openedServerData.ssh_port)
  }

  const onSubmit = (newData: FormProps) => {
    if (openedServer.data !== null) {
      const serverUpdate: SdkModels.ServerUpdate = {
        id: openedServer.data.id,
        ip_address: newData.ip_address,
        ssh_port: Number(newData.ssh_port),
      }
      updateServer(openedServer.data.id, serverUpdate)
    }
  }

  const onCancel = () => {
    navigate(-1)
  }

  useEffect(() => {
    if (openedServer.success) {
      notifySuccess(openedServer.success)
      navigate(-1)
    }
  }, [openedServer.success, openedServer.error])

  useEffect(() => {
    if (openedServer.data !== null) {
      handleSetFormValues(openedServer.data)
    }
  }, [openedServer.data])

  return (
    <Container noTopMargin>
      {openedServer.error !== null &&
        handleDisplayAlertError(openedServer.error)}
      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title="Redefine the connection from Devopness to your server"
          subTitle={`
            If you changed the IP or port used to connect via SSH to this servers Devopness will
            need to know the new configuration in order to still operating in this server.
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
          disabled
        />
        <Label value="IP Address" />
        <Input
          name="ip_address"
          type="text"
          error={errors?.ip_address}
          inputref={register({ required: true })}
        />
        <Label value="SSH Port" />
        <Input
          name="ssh_port"
          type="number"
          removeArrows
          error={errors?.ssh_port}
          inputref={register({ required: true })}
        />

        <GridButtons>
          <CancelButton>
            <Button
              type="button"
              disabled={openedServer.loading}
              buttonType="outlinedSecondary"
              onClick={onCancel}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type="submit"
              disabled={openedServer.loading}
              loading={openedServer.loading}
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
