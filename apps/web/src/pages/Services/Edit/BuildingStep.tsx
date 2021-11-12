import React, { useEffect, useState } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { Controller, useFormContext } from 'react-hook-form'

import { Label, Select, Text } from 'src/components/Forms'

import { useServices } from 'src/redux/services'
interface SelectOption {
  label: string
  value: any
}

interface ServiceType extends SdkModels.ServiceType {
  label: string
}

const BuildingStep = () => {
  const { control, formState, watch, setValue } = useFormContext()
  const { openedService } = useServices()

  const handleSetDefaultValues = (service: SdkModels.Service) => {
    setValue('type', {
      label: service.name,
      value: service.name,
    })
    setValue('version', {
      label: service.version,
      value: service.version,
    })
  }

  useEffect(() => {
    if (openedService.data !== null) {
      handleSetDefaultValues(openedService.data)
    }
  }, [openedService.data])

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
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={[]}
            error={formState.errors?.type}
            readOnly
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
        render={({ ref, ...controllerProps }) => (
          <Select
            inputref={ref}
            options={[]}
            error={formState.errors?.version}
            readOnly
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
