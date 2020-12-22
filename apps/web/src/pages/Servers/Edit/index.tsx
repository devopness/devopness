import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useForm } from 'react-hook-form'
import { navigate } from '@reach/router'

import { useServers, getParameterWithRegex } from '../../../redux/servers'
import { useFormError } from '../../../app/hooks/useFormError'
import { useNotifications } from '../../../app/hooks/notification'

import {
  Input,
  Label,
  Container,
  Text,
  Button,
  Alert
} from '../../../components/Forms'

import {
  GridButtons,
  CancelButton,
  ConfirmButton,
} from './styled'

interface FormProps {
  hostname: string;
  ip_address: string;
  ssh_port: number;
}

const Edit = () => {
  const [submitting, setSubmitting] = useState<boolean>(false)

  const {
    openedServer,
    fetchServerById,
    fetchServersByProjectId,
    updateServer,
    resetOpenedServerData,
    resetOpenedServerError,
    resetOpenedServerDone
  } = useServers()

  const {
    register,
    handleSubmit,
    errors,
    setValue,
    setError,
  } = useForm()

  const { notifySuccess } = useNotifications()

  useFormError(openedServer.error, setError, () => { }, false)

  const onSubmit = (newData: FormProps) => {
    if (openedServer.data) {
      const serverUpdate: SdkModels.ServerUpdate = {
        id: openedServer.data.id,
        ip_address: newData.ip_address,
        ssh_port: Number(newData.ssh_port)
      }
      updateServer(serverUpdate.id, serverUpdate)
      setSubmitting(true)
    }
  }

  const onCancel = (): void => {
    navigate(-1)
  }

  const handleDisplayAlert = () => {
    const alertMessage = openedServer.error?.message
    return alertMessage && <Alert type='error' alertDescription={alertMessage} />
  }

  useEffect(() => {
    if (openedServer.success) {
      notifySuccess(openedServer.success)
      resetOpenedServerDone()
      fetchServersByProjectId()
      navigate(-1)
    }
    setSubmitting(false)
  }, [
    openedServer.success,
    openedServer.error
  ])

  useEffect(() => {
    if (openedServer.data) {
      setValue('hostname', openedServer.data.hostname)
      setValue('ip_address', openedServer.data.ip_address)
      setValue('ssh_port', openedServer.data.ssh_port)
    }
  }, [openedServer.data])

  useEffect(() => {
    const serverId = getParameterWithRegex('/servers/[0-9]+')
    fetchServerById(serverId)

    return () => {
      resetOpenedServerData()
      resetOpenedServerError()
    }
  }, [])

  return (
    <Container noTopMargin>
      {handleDisplayAlert()}
      <form onSubmit={handleSubmit(onSubmit)}>
        <Text
          title='Redefine the connection from Devopness to your server'
          subTitle={`
            If you changed the IP or port used to connect via SSH to this servers Devopness will
            need to know the new configuration in order to still operating in this server.
          `}
        />
        <Label
          value='Hostname'
          help
          helpValue={`
            To prevent mistakes in the redefinition, Devopness will connect  in the new IP to
            validate if you are changing to the same hostname from before.
          `}
        />
        <Input
          name='hostname'
          type='text'
          error={errors?.hostname}
          inputref={register({ required: true })}
          disabled
        />
        <Label value='IP Address' />
        <Input
          name='ip_address'
          type='text'
          error={errors?.ip_address}
          inputref={register({ required: true })}
        />
        <Label value='SSH Port' />
        <Input
          name='ssh_port'
          type='number'
          removeArrows
          error={errors?.ssh_port}
          inputref={register({ required: true })}
        />

        <GridButtons>
          <CancelButton>
            <Button
              type='button'
              disabled={submitting}
              buttonType='outlinedSecondary'
              onClick={onCancel}
            >
              CANCEL
            </Button>
          </CancelButton>
          <ConfirmButton>
            <Button
              type='submit'
              disabled={submitting}
              loading={submitting}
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
