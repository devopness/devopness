import React from 'react'
import { withFormik } from 'formik'

import Grid from '@material-ui/core/Grid'
import { FormContainer, Button, GridContainer } from './styled'
import Select from 'app/components/core/Select'

import {
  propsToValues,
  defaultFormikProps,
} from 'app/helpers/forms'

import { useProfile } from 'app/redux/profile'

const Form = (props) => {
  const { values, onConfirmClick, onCancelClick, setFieldValue } = props
  const { selectedRepos } = useProfile()
  const options = selectedRepos
    .map(repo => ({
      ...repo,
      label: repo.full_name,
      value: repo.name,
    }))

  const onSubmit = ev => {
    ev.preventDefault()
    console.log(values, props)
    onConfirmClick(values.githubProject.value)
  }

  return (
    <FormContainer>
      <Select
        label='Project'
        value={values.githubProject}
        onChange={value => setFieldValue('githubProject', value)}
        options={options}
      />

      <GridContainer>
        <Grid container spacing={1}>
          <Grid item xs={12} sm={6}>
            <Button onClick={onCancelClick} variant='outlined'>
              CANCEL
            </Button>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Button onClick={onSubmit}>
              UPDATE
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
    githubProject: null,
  })

export default withFormik({
  enableReinitialize: true,
  mapPropsToValues,
})(Form)
