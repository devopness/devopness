import React, { useEffect, useState } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Label, LoadStarship } from '@devopness/ui-react'
import { useStaticServices } from '@hooks/static'
import { Controller, useFormContext } from 'react-hook-form'
import { Select, Text } from 'src/components/Forms'
import { RadioInput } from 'src/components/Forms/Input/RadioSelectCards'
import { BannerErrorBoundary } from 'src/router/templates/BannerErrorBoundary'

interface SelectOption {
  label: string
  value: any
}

interface ServiceType extends SdkModels.StaticServiceType {
  label: string
  icon: string
}

function BuildingStep() {
  const [
    supportedVersions,
    setSupportedVersions,
  ] = useState<SelectOption[]>([])
  const { control, formState, watch, setValue } = useFormContext()

  const { data: staticServices, isLoading, isError } = useStaticServices(true)

  const typeOptions: ServiceType[] = staticServices
    ? staticServices.types.map((type: SdkModels.StaticServiceType) => ({
        label: type.human_readable,
        icon: type.value,
        ...type,
      }))
    : []

  const handleSupportedVersions = (service: ServiceType): void => {
    // Clear version and old versions list immediately to prevent showing stale data
    setValue('version', null)
    setSupportedVersions([])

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
  }, [
    watchFieldType,
  ])

  // Auto-select first version when versions list loads
  useEffect(() => {
    if (
      watchFieldType &&
      watchFieldVersion === null &&
      supportedVersions.length > 0
    ) {
      setValue('version', supportedVersions.at(0))
    }
  }, [
    supportedVersions,
    watchFieldType,
    watchFieldVersion,
    setValue,
  ])

  if (isLoading) {
    return <LoadStarship isFullContainer />
  }

  if (isError) {
    return <BannerErrorBoundary />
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
                if (selectedType) {
                  onChange(selectedType)
                  handleSupportedVersions(selectedType)
                }
              },
              ref,
            }}
          />
        )}
        key="type"
        name="type"
        rules={{
          required: true,
        }}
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
        rules={{
          required: true,
        }}
        defaultValue={null}
      />
    </>
  )
}

export default BuildingStep
