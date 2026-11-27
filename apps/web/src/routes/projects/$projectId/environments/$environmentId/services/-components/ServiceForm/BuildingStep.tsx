import { useEffect, useState } from 'react'
import type { SdkModels } from '@devopness/sdk-js'
import { Label, RadioSelectCards, FormText, Select } from '@devopness/ui-react'
import { useStaticServices } from '@hooks/static'
import { Controller, useFormContext } from 'react-hook-form-v7'
import { BannerErrorBoundary } from 'src/routing/templates/BannerErrorBoundary'

import type { ServiceFormData } from '.'

interface SelectOption {
  label: string
  value: string
}

type ServiceType = ServiceFormData['type']

function BuildingStep() {
  const [supportedVersions, setSupportedVersions] = useState<SelectOption[]>([])
  const { control, formState, watch, setValue, resetField } =
    useFormContext<ServiceFormData>()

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
    resetField('version')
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
  }, [watchFieldType])

  // Auto-select first version when versions list loads
  useEffect(() => {
    if (watchFieldType && !watchFieldVersion && supportedVersions.length > 0) {
      const firstSupportedVersion = supportedVersions.at(0)
      if (firstSupportedVersion) {
        setValue('version', firstSupportedVersion)
      }
    }
  }, [supportedVersions, watchFieldType, watchFieldVersion, setValue])

  if (isError) {
    return <BannerErrorBoundary />
  }

  return (
    <>
      <FormText
        title="Manage essential background services for your solution"
        subTitle={`
          Applications often rely on background processes, such as web servers or databases,
          to deliver results. With devopness, you can easily manage these services in one place.
        `}
      />

      <Label value="Service" />
      <Controller
        control={control}
        render={({ field: { onChange }, fieldState }) => (
          <RadioSelectCards
            data={typeOptions.map((type) => ({
              label: type.human_readable,
              value: type.value,
              icon: type.value,
            }))}
            isLoading={isLoading}
            name="type"
            error={fieldState.error}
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
            }}
          />
        )}
        key="type"
        name="type"
        rules={{
          required: true,
        }}
      />

      <Label value="Version" />
      <Controller
        control={control}
        render={({ field: { name, onBlur, onChange, value }, fieldState }) => (
          <Select
            options={supportedVersions}
            error={fieldState.error}
            name={name}
            onBlur={onBlur}
            onChange={onChange}
            value={value}
          />
        )}
        key="version"
        name="version"
        rules={{
          required: true,
        }}
      />
    </>
  )
}

export default BuildingStep
