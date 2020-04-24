import React, { useEffect } from 'react'
import { navigate } from '@reach/router'
import { useForm, Controller } from 'react-hook-form'

import { useProfile } from 'app/redux/profile'

import Select from 'app/components/core/SelectHook'
import FormLayout from 'app/components/core/FormLayout'
import SubMenu from 'app/components/core/SubMenu'

import {
  Header,
  SubText,
  Button,
  ControlContainer,
} from './styled'

const providerOptions = [
  {
    label: 'GitHub',
    value: 'github'
  },
  {
    label: 'GitLab',
    value: 'gitlab'
  },
  {
    label: 'BitBucket',
    value: 'bitbucket'
  },
]

const ConnectSourceForm = () => {
  const { handleSubmit, control } = useForm()

  const { fetchProviders, providers } = useProfile()

  const avaiableLinks = providers.links

  const onSubmit = data => {
    const selectedLink = avaiableLinks[data.providers.value]
    selectedLink && window.location.replace(selectedLink)
  }
  const menu = {
    titles: ['Connect Source Provider '],
    buttons: []
  }

  const onCancel = () => {
    navigate(`/projects/`)
  }

  useEffect(() => {
    fetchProviders()
  }, [])

  return (
    <>
      <SubMenu menu={menu} />

      <form onSubmit={handleSubmit(onSubmit)} >
        <FormLayout>
          <Header>Connect your code</Header>
          <SubText>
            To start you need to connect source code providers to
            your account.
          </SubText>

          {providerOptions &&
            <Controller
              as={<Select />}
              name='providers'
              control={control}
              rules={{ required: true }}
              label='Providers'
              options={providerOptions}
            />
          }

          <ControlContainer>
            <Button onClick={onCancel}>
              CANCEL
            </Button>
            <Button type='submit'>
              CONFIRM
            </Button>
          </ControlContainer>
        </FormLayout>
      </form>
    </>
  )
}

export default ConnectSourceForm
