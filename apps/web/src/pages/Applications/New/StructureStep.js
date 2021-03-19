import React from 'react'
import { useFormContext } from 'react-hook-form'
import PropTypes from 'prop-types'

import {
  Input,
  Text,
  Label,
} from 'src/components/Forms'

const StructureStep = ({ headerTitle, headerSubTitle }) => {
  const { register, formState } = useFormContext()

  return (<>
    <Text
      title={headerTitle}
      subTitle={headerSubTitle}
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
      error={formState.errors?.root_directory}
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
      error={formState.errors?.public_directory}
      inputref={register({ required: true })}
    />
  </>)
}

StructureStep.propTypes = {
  headerTitle: PropTypes.string,
  headerSubTitle: PropTypes.string,
}

export default StructureStep
