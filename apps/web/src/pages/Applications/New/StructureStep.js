import React from 'react'
import PropTypes from 'prop-types'

import {
  Input,
  Text,
  Label,
} from '../../../components/Forms'

const StructureStep = ({ useFormContext, headerTitle, headerSubTitle }) => {
  const { register, errors } = useFormContext()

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

      variant='outlined'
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

      variant='outlined'
      error={errors?.public_directory}
      inputref={register({ required: true })}
    />
  </>)
}

StructureStep.propTypes = {
  useFormContext: PropTypes.any,
  headerTitle: PropTypes.string,
  headerSubTitle: PropTypes.string,
}

export default StructureStep
