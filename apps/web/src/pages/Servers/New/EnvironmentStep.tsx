import React, { useCallback, useEffect, useState } from 'react'
import { navigate } from '@reach/router'
import { Controller, useFormContext } from 'react-hook-form'

import { Text, Label, Select } from '../../../components/Forms'

import { useProjects } from '../../../app/redux/projects'
import { SdkModels } from '@devopness/sdk-js'

interface EnvironmentStepProps {
  environments: SdkModels.Environment[];
  onboarding: boolean;
}

interface OptionsProps {
  label: string;
  value: string | number;
  icon?: string;
  isCreateLink?: boolean;
}

const EnvironmentStep = (props: EnvironmentStepProps) => {
  const [environmentOptions, setEnvironmentOptions] = useState<OptionsProps[]>([])

  const { openedProject } = useProjects()

  const {
    control,
    errors,
    setValue,
    watch
  } = useFormContext()

  const defaultRedirectOptions: OptionsProps[] = [
    {
      icon: 'mdAdd',
      label: 'Create a new Environment',
      value: 'redirect_environments',
      isCreateLink: true
    }
  ]

  const watchSelectEnvironment = watch('environment')

  const handleChangeOption = useCallback((optionSelected: OptionsProps) => {
    const redirectToCreateEnvironment: boolean = optionSelected.value.toString() === 'redirect_environments'

    if (redirectToCreateEnvironment && openedProject.data?.id) {
      navigate(`/projects/${openedProject.data?.id}/environments/add/`)
    }
  }, [openedProject.data])

  useEffect(() => {
    if (watchSelectEnvironment) {
      handleChangeOption(watchSelectEnvironment)
    }
  }, [watchSelectEnvironment])

  useEffect(() => {
    if (Array.isArray(props.environments)) {
      const options: OptionsProps[] = props.environments.map((environment) => ({
        label: environment.name,
        value: environment.id,
      }))

      setEnvironmentOptions([...options, ...defaultRedirectOptions])

      if (props.onboarding && props.environments.length === 1) {
        setValue('environment', options[0])
      } else {
        setValue('environment', null)
      }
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
        isDisabled={props.onboarding}
        error={errors?.environment || errors?.environment_id}
        rules={{ required: true }}
        control={control}
        blurInputOnSelect
      />
    </>
  )
}

export default EnvironmentStep
