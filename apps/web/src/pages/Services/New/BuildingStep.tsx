import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Controller, useFormContext } from 'react-hook-form'

import { Label, Select, Text } from 'src/components/Forms'

import { useStaticData } from 'src/app/redux/static-data'

interface SelectOption {
  label: string
  value: any
}

interface ServiceType extends SdkModels.ServiceType {
  label: string
}

const BuildingStep = () => {
  const [typeOptions, setTypeOptions] = useState<ServiceType[]>([])
  const [supportedVersions, setSupportedVersions] = useState<SelectOption[]>([])

  const { control, formState, watch, setValue } = useFormContext()

  const { fetchServiceOptions, staticData, resetOptions } = useStaticData()

  const handleSetServiceOptions = (types: SdkModels.ServiceType[]): void => {
    const typeOptions: ServiceType[] = types.map(
      (type: SdkModels.ServiceType) => ({
        label: type.human_readable,
        ...type,
      })
    )

    setTypeOptions(typeOptions)
  }

  const handleSupportedVersions = (service: ServiceType): void => {
    setValue('version', null)

    const supportedVersions: SelectOption[] = service.supported_versions.map(
      (support: SdkModels.ServiceTypeSupportedVersions): SelectOption => ({
        label: support.version || '—',
        value: support.version || '—',
      })
    )

    setSupportedVersions(supportedVersions)
  }

  const watchFieldType: ServiceType = watch('type')

  useEffect(() => {
    if (watchFieldType) {
      handleSupportedVersions(watchFieldType)
    }
  }, [watchFieldType])

  useEffect(() => {
    if (staticData.services.types !== null) {
      handleSetServiceOptions(staticData.services.types)
    }
  }, [staticData.services.types])

  useEffect(() => {
    fetchServiceOptions()

    return () => {
      resetOptions()
    }
  }, [])

  return (
    <>
      <Text
        title="Manage essential background services for your solution"
        subTitle={`
          Applications often rely on background processes, such as web servers or databases,
          to deliver results. With devopness, you can easily manage these services in one place.          Applications often rely on background processes, such as web servers or databases, to deliver results. With devopness, you can easily manage these services in one place.
        `}
      />

      <Label value="Service" />
      <Controller
        control={control}
        render={(controllerProps) => (
          <Select
            inputref={controllerProps.ref}
            options={typeOptions}
            error={formState.errors?.type}
            {...controllerProps}
          />
        )}
        key="type"
        name="type"
        rules={{ required: true }}
        defaultValue={null}
      />

      <Label value="Version" />
      <Controller
        control={control}
        render={(controllerProps) => (
          <Select
            inputref={controllerProps.ref}
            options={supportedVersions}
            error={formState.errors?.version}
            {...controllerProps}
          />
        )}
        key="version"
        name="version"
        rules={{ required: true }}
        defaultValue={null}
      />
    </>
  )
}

export default BuildingStep
