import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Controller, useFormContext } from 'react-hook-form'

import { useApplications } from '../../../app/redux/applications'

import {
  Text,
  Input,
  Label,
  Select,
} from '../../../components/Forms'

interface ApplicationTypeOptionsProps {
  label: string;
  value: SdkModels.ApplicationType;
}

const RepositoryStep = () => {
  const [isWeb, setIsWeb] = useState<boolean>(false)

  const { errors, control, watch, setValue } = useFormContext()

  const { openedApplication } = useApplications()

  const watchApplicationType: ApplicationTypeOptionsProps = watch('application_type')

  const openedApplicationData: SdkModels.Application | null = openedApplication.data

  const handleSetDefaultValues = (application: SdkModels.Application) => {
    if (application.type === SdkModels.ApplicationType.Web) {
      setValue('domain_name', application.domain_name)
    } else {
      setValue('name', application.name)
    }

    if (application.source_provider) {
      const {
        provider,
        provider_human_readable,
        provider_user_nickname
      } = application.source_provider

      setValue('source_provider', {
        icon: provider,
        label: `${provider_human_readable} (${provider_user_nickname})`,
        value: application.source_provider
      })
    }

    setValue('repository', {
      label: `${application.repository} (${application.repository_owner})`,
      value: application.repository
    })

    const applicationTypes: ApplicationTypeOptionsProps[] = [
      { label: 'Web', value: SdkModels.ApplicationType.Web },
      { label: 'Non-Web', value: SdkModels.ApplicationType.NonWeb },
    ]

    const applicationType = applicationTypes.find((applicationType) => {
      return (applicationType.value === application.type)
    })

    if (applicationType) {
      setValue('application_type', applicationType)
    }
  }

  useEffect(() => {
    if (watchApplicationType) {
      setIsWeb(watchApplicationType.value === SdkModels.ApplicationType.Web)
    }
  }, [watchApplicationType])

  useEffect(() => {
    if (openedApplicationData) {
      handleSetDefaultValues(openedApplicationData)
    }
  }, [openedApplicationData])

  return (<>
    <Text
      title='Connect your code!'
      subTitle={`
        To create an application on devopness you need to grant access
        to your code provider account with the desired repository of your solution.
      `}
    />

    <Label key='source_provider_label' value='Source provider' />
    <Controller
      defaultValue={null}
      as={<Select />}
      key='source_provider'
      name='source_provider'
      control={control}
      options={[]}
      error={errors?.source_provider}
      rules={{ required: true }}
      isDisabled
    />

    <Label key='repository_label' value='Repository' />
    <Controller
      defaultValue={null}
      as={<Select />}
      key='repository'
      name='repository'
      control={control}
      options={[]}
      error={errors?.repository}
      rules={{ required: true }}
      isDisabled
    />

    <Label
      key='application_type_label'
      value='Application Type'
      help
      helpValue={`
        If you want your application to be accessible on the Web,
        Devopness will provide the installation of a web server on
        the selected servers that will be accessible from a domain
        name of your choice.
      `}
    />
    <Controller
      defaultValue={null}
      as={<Select />}
      key='application_type'
      name='application_type'
      control={control}
      options={[]}
      error={errors?.application_type}
      rules={{ required: true }}
      isDisabled
    />

    <Label key='name_label' value={isWeb ? 'Domain-name' : 'Name'} />
    <Controller
      defaultValue={null}
      as={<Input type='text' />}
      key='domain_name'
      name={
        (openedApplicationData?.type === SdkModels.ApplicationType.Web)
          ? 'domain_name'
          : 'name'
      }
      control={control}
      error={errors?.name || errors?.domain_name}
      rules={{ required: true }}
      disabled
    />
  </>)
}

export default RepositoryStep
