import React from 'react'
import { withFormik } from 'formik'

import Grid from '@material-ui/core/Grid'
import { FormContainer, Button, GridContainer } from './styled'
import Select from 'app/components/core/Select'

import {
  propsToValues,
  defaultFormikProps,
} from 'app/helpers/forms'

const Form = (props) => {
  const { values } = props

  // TODO remove and bind to real github fetch
  const options = [
    { label: 'ea3b240 FIX: copy code case', value: 'ea3b240' },
    { label: '3f4b137 ENH: update loader size in confirmation step', value: '3f4b137' },
    { label: '2122bb0 REF: update button children type', value: '2122bb0' },
    { label: '2bd4fae ENH: update old loaders to new one', value: '2bd4fae' },
    { label: 'f835315 REF: make loader more generic', value: 'f835315' },
    { label: '7d934b5 FIX: change Multiform prop', value: '7d934b5' },
    { label: '386bcc3 REF: cleanup WaitDeploy', value: '386bcc3' },
    { label: 'fa4a7d8 ENH: move confirmation to previous step', value: 'fa4a7d8' },
    { label: 'f4934c9 REF: break down WaitDeploy component', value: 'f4934c9' },
    { label: '4c1945c REF: update server duck to use new fetch pattern', value: '4c1945c' },
  ]
  const onSubmit = ev => {
    ev.preventDefault()
    console.log(values, props)
    console.log(values)
  }

  return (
    <FormContainer>
      <Select
        label='Account'
        name='githubCommit'
        value={options[0]}
        onChange={console.log}
        hasError={false}
        options={options}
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
    githubCommit: '',
  })

export default withFormik({
  enableReinitialize: true,
  mapPropsToValues,
})(Form)
