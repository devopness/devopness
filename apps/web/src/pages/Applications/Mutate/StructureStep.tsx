import React, { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

import type { SdkModels } from '@devopness/sdk-js'

import { Text, Label, Input } from 'src/components/Forms'
import { isDefined } from 'src/utils/type-guards'

type StructureStepFormData = {
  root_directory: string
  public_directory: string
}

interface StructureStepPageProps {
  application: SdkModels.Application | undefined
}

function StructureStep({ application }: StructureStepPageProps) {
  const { formState, register, setValue } =
    useFormContext<StructureStepFormData>()

  useEffect(() => {
    if (!isDefined(application)) return

    const { root_directory, public_directory } = application

    if (root_directory) {
      setValue('root_directory', root_directory)
    }

    if (public_directory) {
      setValue('public_directory', public_directory)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    application,
  ])

  return (
    <>
      <Text
        title={`Define your repository's directory layout!`}
        subTitle={`
        Here you can define the directory structure to contemplate
        the specifics that your deployment and public files may need.
      `}
      />

      <Label
        key="root_directory_label"
        value="Root directory (Optional)"
      />
      <Input
        type="text"
        key="root_directory"
        name="root_directory"
        placeholder="/e..g.: /src or /lib/src"
        error={formState.errors?.root_directory}
        inputref={register({ required: false })}
      />

      <Label
        key="public_directory_label"
        value="Public directory"
      />
      <Input
        type="text"
        key="public_directory"
        name="public_directory"
        placeholder="/public"
        error={formState.errors?.public_directory}
        inputref={register({ required: true })}
      />
    </>
  )
}

export type { StructureStepFormData }

export { StructureStep }
