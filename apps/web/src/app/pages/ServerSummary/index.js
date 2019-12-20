import React from 'react'

import ServersTable from './ServersTable'

import {
  ComponentContainer,
  Header,
  Title,
  Body,
} from './styled'

const ServerSummary = () => {
  return (
    <ComponentContainer>
      <Header>
        <Title>
          All Servers
        </Title>
      </Header>
      <Body>
        <ServersTable />
      </Body>
    </ComponentContainer>
  )
}

export default ServerSummary
