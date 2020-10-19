import React, { useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { Controller } from 'react-hook-form'

import { Text, Label, Select } from '../../../components/Forms'

import { useProjects } from '../../../app/redux/projects'
import { SdkModels } from '@devopness/sdk-js'

interface EnvironmentStepProps {
  useFormContext: any;
  environments: SdkModels.Environment[];
  onboarding: boolean;
}

interface OptionsProps {
  label: string;
  value: string | number;
}

const EnvironmentStep = (props: EnvironmentStepProps) => {
  const [environmentOptions, setEnvironmentOptions] = useState<OptionsProps[]>([])
  const [isOnboarding, setIsOnboarding] = useState<boolean>(false)

  const { openedProject } = useProjects()

  const {
    control,
    errors,
    setValue,
    watch
  } = props.useFormContext()

  const defaultRedirectOptions: OptionsProps[] = [
    {
      label: 'Create a new Environment',
      value: 'redirect_environments',
    }
  ]

  const watchSelectEnvironment = watch('environment')

  const handleChangeOption = (optionSelected: OptionsProps) => {
    const redirectToCreateEnvironment: boolean = 'redirect_environments' === optionSelected.value.toString()

    if (redirectToCreateEnvironment && openedProject?.id) {
      navigate(`/projects/${openedProject.id}/environments/add/`)
    }
  }

  useEffect(() => {
    if (watchSelectEnvironment) {
      handleChangeOption(watchSelectEnvironment)
    }
  }, [watchSelectEnvironment])

  useEffect(() => {
    if (props.environments.length > 0) {
      setIsOnboarding(props.environments.length === 1)

      const options: OptionsProps[] = props.environments.map((environment) => ({
        label: environment.name,
        value: environment.id,
      }))
      setEnvironmentOptions([...options, ...defaultRedirectOptions])
      setValue('environment', options[0])
    }
  }, [props.environments, props.onboarding])

  return (
    <>
      <Text
        title='Ease your server management organizing by environments'
        subTitle={`
          To organize the resources of a project, we expanded the environments
          concept in development to also include infrastructure items such as servers
          and items that can be installed in them.
        `}
      />

      <Label value='Environments' />
      <Controller
        as={<Select />}
        key='environment'
        name='environment'
        options={environmentOptions}
        defaultValue={null}
        isDisabled={isOnboarding}
        error={errors?.environment || errors?.environment_id}
        rules={{ required: true }}
        control={control}
        blurInputOnSelect
      />
    </>
  )
}

export default EnvironmentStep
