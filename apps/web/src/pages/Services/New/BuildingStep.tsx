import React, { useEffect, useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import { useStaticData } from 'src/app/redux/static-data'
import { Label, Select, Text } from 'src/components/Forms'
import { RadioInput } from 'src/components/Forms/Input/RadioSelectCards'

interface SelectOption {
  label: string
  value: any
}

interface ServiceType extends SdkModels.StaticServiceType {
  label: string
  icon: string
}

const BuildingStep = () => {
  const [
    typeOptions,
    setTypeOptions,
  ] = useState<ServiceType[]>([])
  const [
    supportedVersions,
    setSupportedVersions,
  ] = useState<SelectOption[]>([])

  const { control, formState, watch, setValue } = useFormContext()

  const { fetchServiceOptions, staticData, resetOptions } = useStaticData()

  const handleSetServiceOptions = (
    types: SdkModels.StaticServiceType[]
  ): void => {
    const typeOptions: ServiceType[] = types.map(
      (type: SdkModels.StaticServiceType) => ({
        label: type.human_readable,
        icon: type.value,
        ...type,
      })
    )

    setTypeOptions(typeOptions)
  }

  const handleSupportedVersions = (service: ServiceType): void => {
    setValue('version', null)

    const supportedVersions: SelectOption[] = service.supported_versions.map(
      (
        support: SdkModels.StaticServiceTypeSupportedVersions
      ): SelectOption => ({
        label: support.version || '—',
        value: support.version || '—',
      })
    )

    setSupportedVersions(supportedVersions)
  }

  const watchFieldType: ServiceType = watch('type')
  const watchFieldVersion = watch('version')

  useEffect(() => {
    if (watchFieldType) {
      handleSupportedVersions(watchFieldType)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    watchFieldType,
  ])

  useEffect(() => {
    if (staticData.services.types !== null) {
      handleSetServiceOptions(staticData.services.types)
    }
  }, [
    staticData.services.types,
  ])

  useEffect(() => {
    fetchServiceOptions()

    return () => {
      resetOptions()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (
    watchFieldType &&
    watchFieldVersion === null &&
    supportedVersions.length > 0
  ) {
    setValue('version', supportedVersions.at(0))
  }

  return (
    <>
      <Text
        title="Manage essential background services for your solution"
        subTitle={`
          Applications often rely on background processes, such as web servers or databases,
          to deliver results. With devopness, you can easily manage these services in one place.
        `}
      />

      <Label value="Service" />
      <Controller
        control={control}
        render={({ onChange, ref }) => (
          <RadioInput
            data={typeOptions.map((type) => ({
              label: type.human_readable,
              value: type.value,
              icon: type.value,
            }))}
            name="type"
            error={formState.errors?.type}
            inputProps={{
              onChange: ({ target }) => {
                const selectedType = typeOptions.find(
                  (type) => type.value === target.value
                )
                onChange(selectedType)
                setValue('version', null)
              },
              ref,
            }}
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
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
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
