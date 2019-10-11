import React from 'react'
import { get, slice } from 'lodash'
import { withFormik } from 'formik'

import Grid from '@material-ui/core/Grid'
import { FormContainer, Button, GridContainer } from './styled'
import Select from 'app/components/core/Select'

import {
  propsToValues,
  defaultFormikProps,
  hasError,
} from 'app/helpers/forms'

const parseBranchesToOptions = (branches = []) =>
  branches.map(branch => {
    const name = get(branch, 'name')
    const hash = get(branch, 'commit.hash')
    const label = `${slice(hash, 0, 6).join('')}: ${name}`
    return {
      label,
      value: hash,
    }
  })

const Form = (props) => {
  const { values, onConfirmClick, setFieldValue, branches } = props
  const options = parseBranchesToOptions(branches)

  const onSubmit = ev => {
    ev.preventDefault()
    // TODO: onSubmit change creatingProject
    console.log(values, props)
    values.githubBranch && onConfirmClick(values.githubBranch.label)
  }

  return (
    <FormContainer>
      <Select
        label='Branch'
        options={options}
        placeholder='Select a branch'
        value={values.githubBranch}
        onChange={value => setFieldValue('githubBranch', value)}
        hasError={hasError(props, 'githubBranch')}
      />

      <GridContainer>
        <Grid container spacing={1}>
          <Grid item xs={12} sm={12}>
            <Button onClick={onSubmit}>
              Deploy
            </Button>
          </Grid>
        </Grid>
      </GridContainer>
    </FormContainer>
  )
}

Form.propTypes = {
  ...defaultFormikProps,
}

const mapPropsToValues = propsToValues
  .fromInitialState({
    githubBranch: null,
  })

export default withFormik({
  enableReinitialize: true,
  mapPropsToValues,
})(Form)
