import React, { useState } from 'react'

import Select from 'app/components/core/Select'

import {
  Header,
  SubText,
} from './styled'

const providers = [
  {
    label: 'GitLab',
    value: 'gitlab'
  },
  {
    label: 'GitHub',
    value: 'github'
  },
  {
    label: 'BitBucket',
    value: 'bitbucket'
  },
]

const ConnectSourceForm = () => {
  const [provider, setProvider] = useState(providers[0])
  return (
    <>
      <Header>Connect your code</Header>
      <SubText>
        To start you need to connect source code providers to
        your account.
      </SubText>

      <Select
        label='Providers'
        value={provider}
        onChange={provider => setProvider(provider)}

        options={providers}
      />

    </>
  )
}

export default ConnectSourceForm
