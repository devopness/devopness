import React from 'react'
import PropTypes from 'prop-types'

import Grid from '@material-ui/core/Grid'
import { Text, Container, FormContainer, Button, GridContainer } from './styled'
import Select from 'app/components/core/Select'

const DialogContainer = (props) => {
  const { handleReturn, handleNextStage } = props
  const options = [
    { label: 'plantaz/devopness', value: 'devopness' },
    { label: 'plantaz/findout', value: 'findout' }
  ]

  return (
    <Container>
      <Text color='secondary' variant='h5'>
        Set your GitHub Project
      </Text>

      <FormContainer>
        <Select
          label='Account'
          name='githubAccount'
          value='plantaz[#63384]'
          onChange={console.log}
          hasError={console.log}
          options={options}
        />

        <Select
          label='Project'
          name='githubAccount'
          value={options[0]}
          onChange={console.log}
          hasError={console.log}
          options={options}
        />

        <GridContainer>
          <Grid container spacing={1}>
            <Grid item xs={12} sm={6}>
              <Button onClick={handleReturn} variant='outlined'>
                CANCEL
              </Button>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Button onClick={handleNextStage}>
                UPDATE
              </Button>
            </Grid>
          </Grid>
        </GridContainer>
      </FormContainer>
    </Container>
  )
}

DialogContainer.propTypes = {
  handleReturn: PropTypes.func.isRequired,
  handleNextStage: PropTypes.func.isRequired,
}
export default DialogContainer
