import React, { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

import { Text, Label, Input } from 'src/components/Forms'

import { servers } from 'src/services/devopness'

import { getRandomCharacters } from 'src/helpers/random'

import { useEnvironments } from 'src/redux/environments'
import { useProjects } from 'src/app/redux/projects'

import { StepDetails } from '../New.types'

export const selfHostedStepDetails: StepDetails = {
  label: 'Custom',
  validateFields: ['ip_address', 'ssh_port'],
}

const SelfHostedForm = () => {
  const { openedProject } = useProjects()
  const { openedEnvironment } = useEnvironments()

  const { formState, register, setValue, watch } = useFormContext()

  const watchServername = watch('servername', '')

  const handleSetValue = (fieldName: string, value: string | number) => {
    setValue(fieldName, value, { shouldValidate: true })
  }

  const handleServerNameGenerator = () => {
    if (openedProject.data?.name && openedEnvironment.data?.name) {
      const randomCaracters = getRandomCharacters('charactersAndnumbers')
      const newServerName = `${openedProject.data.name} ${openedEnvironment.data.name} ${randomCaracters}`
      handleSetValue('servername', newServerName)
    }
  }

  const handleChangeHostName = (serverName: string) => {
    const convertToHostname = servers.convertToHostname(serverName)
    handleSetValue('hostname', convertToHostname)
  }

  useEffect(() => {
    if (watchServername !== null) {
      handleChangeHostName(watchServername)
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
        title="Connect via IP Address"
        subTitle={`
          To connect a custom (existing) server to Devopness, provide IP and
          SSH Port for remote access to your server.
        `}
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
    </>
  )
}

export default SelfHostedForm
