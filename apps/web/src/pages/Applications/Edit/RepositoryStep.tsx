import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Controller, useFormContext } from 'react-hook-form'

import { useApplications } from 'src/app/redux/applications'

import { Text, Input, Label, Select } from 'src/components/Forms'

interface ApplicationTypeOptionsProps {
  label: string
  value: SdkModels.ApplicationType
}

const RepositoryStep = () => {
  const [isWeb, setIsWeb] = useState<boolean>(false)

  const { formState, control, register, setValue } = useFormContext()

  const { openedApplication } = useApplications()

  const handleSetDefaultValues = (application: SdkModels.Application) => {
    if (application.source_provider) {
      const {
        provider,
        provider_human_readable,
        provider_user_nickname,
      } = application.source_provider

      setValue('source_provider', {
        icon: provider,
        label: `${provider_human_readable} (${provider_user_nickname})`,
        value: application.source_provider,
      })
    }

    setValue('repository', {
      label: `${application.repository} (${application.repository_owner})`,
      value: application.repository,
    })

    const applicationTypes: ApplicationTypeOptionsProps[] = [
      { label: 'Web', value: SdkModels.ApplicationType.Web },
      { label: 'Non-Web', value: SdkModels.ApplicationType.NonWeb },
    ]

    const applicationType = applicationTypes.find((applicationType) => {
      return applicationType.value === application.type
    })

    if (applicationType) {
      setValue('application_type', applicationType)
    }
    setIsWeb(application.type === SdkModels.ApplicationType.Web)
    if (application.type === SdkModels.ApplicationType.Web) {
      setValue('domain_name', application.domain_name)
    } else {
      setValue('name', application.name)
    }
  }

  useEffect(() => {
    openedApplication.data && handleSetDefaultValues(openedApplication.data)
  }, [openedApplication.data])

  return (
    <>
      <Text
        title="Connect your code!"
        subTitle={`
        To create an application on devopness you need to grant access
        to your code provider account with the desired repository of your solution.
      `}
      />

      <Label key="source_provider_label" value="Source provider" />
      <Controller
        control={control}
        render={(controllerProps) => (
          <Select
            inputref={controllerProps.ref}
            options={[]}
            error={formState.errors?.source_provider}
            readOnly
            {...controllerProps}
          />
        )}
        key="source_provider"
        name="source_provider"
        rules={{ required: true }}
        defaultValue={null}
      />

      <Label key="repository_label" value="Repository" />
      <Controller
        control={control}
        render={(controllerProps) => (
          <Select
            inputref={controllerProps.ref}
            options={[]}
            error={formState.errors?.repository}
            readOnly
            {...controllerProps}
          />
        )}
        key="repository"
        name="repository"
        rules={{ required: true }}
        defaultValue={null}
      />

      <Label
        key="application_type_label"
        value="Application Type"
        help
        helpValue={`
        If you want your application to be accessible on the Web,
        Devopness will provide the installation of a web server on
        the selected servers that will be accessible from a domain
        name of your choice.
      `}
      />
      <Controller
        control={control}
        render={(controllerProps) => (
          <Select
            inputref={controllerProps.ref}
            options={[]}
            error={formState.errors?.application_type}
            readOnly
            {...controllerProps}
          />
        )}
        key="application_type"
        name="application_type"
        rules={{ required: true }}
        defaultValue={null}
      />

      <Label key="domain_name_label" value={isWeb ? 'Domain-name' : 'Name'} />
      {openedApplication.data?.type === SdkModels.ApplicationType.Web ? (
        <Input
          type="text"
          key="domain_name"
          name="domain_name"
          placeholder="www.myawesomewebsite.com"
          error={formState.errors?.domain_name}
          inputref={register({ required: true })}
          readOnly
        />
      ) : (
        <Input
          type="text"
          key="name"
          name="name"
          placeholder="My Awesome Web site"
          error={formState.errors?.name}
          inputref={register({ required: true })}
          readOnly
        />
      )}
    </>
  )
}

export default RepositoryStep
