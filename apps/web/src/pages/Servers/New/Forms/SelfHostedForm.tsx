import React, { useEffect } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import { Text, Label, Input, Select } from 'src/components/Forms'

import { getRandomCharacters } from 'src/helpers/random'
import { servers } from 'src/services/devopness'

import { StepDetails } from '../SpecificationsStep'
import { useEnvironments } from 'src/redux/environments'
import { useProjects } from 'src/app/redux/projects'

export const selfHostedStepDetails: StepDetails = {
  label: 'Self-hosted',
  validateFields: [
    'provider',
    'hostname',
    'ip_address',
    'ssh_port',
    'validate_web_public_access',
  ],
}

const SelfHostedForm = () => {
  const { openedProject } = useProjects()
  const { openedEnvironment } = useEnvironments()

  const { formState, register, control, setValue, watch } = useFormContext()

  const handleSetValue = (fieldName: string, value: string | number) => {
    setValue(fieldName, value, { shouldValidate: true })
  }

  const handleServerNameGenerator = () => {
    if (openedProject.data?.name && openedEnvironment.data?.name) {
      const randomCaracters = getRandomCharacters('charactersAndnumbers', 2)
      const newServerName = `${openedProject.data.name} ${openedEnvironment.data.name} ${randomCaracters}`
      handleSetValue('servername', newServerName)
    }
  }

  const handleChangeHostName = (serverName: string = '') => {
    const convertToHostname = servers.convertToHostname(serverName)
    handleSetValue('hostname', convertToHostname)
  }

  const watchServername = watch(['servername'])

  useEffect(() => {
    const serverName = watchServername.servername
    if (serverName !== null) {
      handleChangeHostName(serverName)
    }
  }, [watchServername])

  useEffect(() => {
    if (openedProject.data?.name && openedEnvironment.data?.name) {
      handleServerNameGenerator()
    }
  }, [openedProject.data, openedEnvironment.data])

  return (
    <>
      <Text
        title="Connect and configure a server"
        subTitle={`
          To connect an existing server to Devopness, provide an IP and SSH for SSH access and make sure it's are using Ubuntu 18.
        `}
      />

      <Label value="Server name" />
      <Input
        type="text"
        name="servername"
        error={formState.errors?.servername}
        inputref={register({ required: true })}
      />

      <Label
        value="Hostname"
        help
        helpValue={`
          The hostname must not contain spaces, underscores, accented characters or uppercase letters.
        `}
      />
      <Input
        type="text"
        name="hostname"
        error={formState.errors?.hostname}
        inputref={register({ required: true })}
        readOnly
      />

      <Label value="Public IP Address" />
      <Input
        type="text"
        name="ip_address"
        error={formState.errors?.ip_address}
        inputref={register({ required: true })}
      />

      <Label
        value="SSH Port"
        help
        helpValue={`
          The network port used by the SSH service running on the server. Usually port 22.
        `}
      />
      <Input
        type="number"
        removeArrows
        name="ssh_port"
        defaultValue={22}
        error={formState.errors?.ssh_port}
        inputref={register({ required: true })}
      />

      <Label value="OS" />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={[{ label: 'Ubuntu 18.04 LTS', value: 'Ubuntu 18.04 LTS' }]}
            error={formState.errors?.os}
            isDisabled
            {...controllerProps}
          />
        )}
        key="os"
        name="os"
        rules={{ required: true }}
        defaultValue={{ label: 'Ubuntu 18.04 LTS', value: 'Ubuntu 18.04 LTS' }}
      />

      <Label
        value="Validate web access to server"
        help
        helpValue={`
          Publish a simple landing page in the root domain of your web server
          to access via IP server.
        `}
      />
      <Controller
        control={control}
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={[
              { label: 'Yes', value: true },
              { label: 'No', value: false },
            ]}
            error={formState.errors?.validate_web_public_access}
            {...controllerProps}
          />
        )}
        key="validate_web_public_access"
        name="validate_web_public_access"
        rules={{ required: true }}
        defaultValue={{
          label: 'Yes',
          value: true,
        }}
      />
    </>
  )
}

export default SelfHostedForm
