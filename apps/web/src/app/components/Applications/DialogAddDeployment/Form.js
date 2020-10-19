import React from 'react'
import { get, slice } from 'lodash'
import PropTypes from 'prop-types'
import { useForm, Controller } from 'react-hook-form'

import { useDeployments } from 'app/redux/deployments'
import { useApplications } from 'app/redux/applications'

import Grid from '@material-ui/core/Grid'
import { FormContainer, Button, GridContainer } from './styled'
import Select from 'app/components/core/SelectHook'

const parseBranchesToOptions = (branches = []) =>
  branches &&
  branches.map(branch => {
    const name = get(branch, 'name')
    const hash = get(branch, 'commit.hash')
    const label = `${slice(hash, 0, 6).join('')}: ${name}`
    return {
      ...branch,
      label,
      value: hash,
      branch: name,
    }
  })

const Form = ({ onConfirmClick, branches }) => {
  const { handleSubmit, control, errors } = useForm()

  const options = parseBranchesToOptions(branches)

  const { openedApplication } = useApplications()
  const { fetchDeploymentsByAppId } = useDeployments()

  const onSubmit = data => {
    data.branch && onConfirmClick(data.branch)
    openedApplication?.id && fetchDeploymentsByAppId(openedApplication.id)
  }

  return (
    <FormContainer onSubmit={handleSubmit(onSubmit)}>
      <Controller
        as={<Select />}
        name='branch'
        label='Select a branch'
        options={options}
        defaultValue={null}
        control={control}
        error={errors?.branch}
        rules={{ required: true }}
      />

      <GridContainer>
        <Grid container spacing={1}>
          <Grid item xs={12} sm={12}>
            <Button type='submit'>
              Deploy
            </Button>
          </Grid>
        </Grid>
      </GridContainer>
    </FormContainer>
  )
}

Form.propTypes = {
  onConfirmClick: PropTypes.func,
  branches: PropTypes.array,
}

export default Form
