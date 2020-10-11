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
  redirect?: string;
}

const EnvironmentStep = (props: EnvironmentStepProps) => {
  const [environmentOptions, setEnvironmentOptions] = useState<OptionsProps[]>([])

  const { openedProject } = useProjects()

  const {
    control,
    errors,
    setValue
  } = props.useFormContext()

  const defaultRedirectOptions: OptionsProps[] = [
    {
      label: 'Create a new Environment',
      value: 'redirect_environments',
      redirect: `/projects/${openedProject?.id}/environments/add/`
    }
  ]

  const defaultOnboardingOption = {
    label: 'Production',
    value: 0
  }

  const handleChangeOption = (optionSelected: OptionsProps) => {
    const isOptionDefault: boolean = 'redirect_environments' === optionSelected.value.toString()

    if (isOptionDefault) {
      navigate(`${optionSelected?.redirect}`)
    }
  }

  useEffect(() => {
    if (props.environments.length > 0 && !props.onboarding) {
      const options: OptionsProps[] = props.environments.map((environment) => ({
        label: environment.name,
        value: environment.id,
      }))
      setEnvironmentOptions([...options, ...defaultRedirectOptions])
      setValue('environment', null)
    } else {
      setEnvironmentOptions([])
      setValue('environment', defaultOnboardingOption)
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
        onChange={([selected]: OptionsProps[]) => {
          handleChangeOption(selected)
          return selected
        }}
        isDisabled={environmentOptions.length === 0}
        error={errors?.environment}
        rules={{ required: true }}
        control={control}
        blurInputOnSelect
      />
    </>
  )
}

export default EnvironmentStep
