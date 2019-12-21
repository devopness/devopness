import React from 'react'
import { Link } from 'react-router-dom'

import Button from 'app/components/core/Button'

import ServersTable from './ServersTable'

import {
  ComponentContainer,
  Header,
  Title,
  SummaryHeader,
  Body,
} from './styled'

const ServerSummary = () => {
  return (
    <ComponentContainer>
      <Header>

        <SummaryHeader>
          <Title>
            Summary
          </Title>

          <Link to='/new-server'>
            <Button small >
              Create
            </Button>
          </Link>

        </SummaryHeader>
      </Header>
      <Body>
        <ServersTable />
      </Body>
    </ComponentContainer>
  )
}

export default ServerSummary
