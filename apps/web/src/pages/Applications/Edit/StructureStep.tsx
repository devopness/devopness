import React, { useEffect } from 'react'
import { SdkModels } from '@devopness/sdk-js'
import { useFormContext } from 'react-hook-form'

import { useApplications } from '../../../app/redux/applications'

import { Text, Label, Input } from '../../../components/Forms'

const StructureStep = () => {
  const { openedApplication } = useApplications()

  const { register, errors, setValue } = useFormContext()

  const handleSetDefaultValues = () => {
    const { root_directory, public_directory }: SdkModels.Application = openedApplication.data

    root_directory && setValue('root_directory', root_directory)
    public_directory && setValue('public_directory', public_directory)
  }

  useEffect(() => {
    if (openedApplication.data) {
      handleSetDefaultValues()
    }
  }, [openedApplication.data])

  return (<>
    <Text
      title={`Define your repository's directory layout!`}
      subTitle={`
        Here you can define the directory structure to contemplate
        the specifics that your deployment and public files may need.
      `}
    />

    <Label
      key='root_directory_label'
      value='Root directory (Optional)'
    />
    <Input
      type='text'
      key='root_directory'
      name='root_directory'
      placeholder='/e..g.: /src or /lib/src'
      error={errors?.root_directory}
      inputref={register({ required: false })}
    />

    <Label
      key='public_directory_label'
      value='Public directory'
    />
    <Input
      type='text'
      key='public_directory'
      name='public_directory'
      placeholder='/public'
      error={errors?.public_directory}
      inputref={register({ required: true })}
    />
  </>)
}

export default StructureStep
