import React from 'react'
import { navigate } from '@reach/router'

import { useProjects } from 'app/redux/projects'
import { useServers } from 'app/redux/servers'

import Aws from 'app/components/core/icons/Aws'
import Server from 'app/components/core/icons/Server'
import DigitalOcean from 'app/components/core/icons/DigitalOcean'
import get from 'lodash/get'
import find from 'lodash/find'

import {
  Text,
  Button,
  Table,
  Column,
} from './styled'

const icons = {
  aws: <Aws />,
  selfHosted: <Server />,
  digitalOcean: <DigitalOcean />,
}

const columns = [
  { id: 'provider', name: 'Provider' },
  { id: 'name', name: 'Name' },
  { id: 'space1', name: '' },
  { id: 'ip', name: 'ip address' },
  { id: 'ssh', name: 'SSH PORT' },
  { id: 'action', name: 'Action' },
]

const DeploymentsTable = (props) => {
  const { servers, selectOpenedServer } = useServers()
  const { openedProject } = useProjects()
  const serversData = servers && servers.data

  const getIcon = (brand) => get(icons, brand, (<Server />))

  const data = serversData
    ? serversData.map(server => (
      {
        id: server.id,
        provider: 'selfHosted',
        name: server.hostname,
        ip: server.ip_address,
        ssh: server.ssh_port,
        action: 'view details',
      }
    ))
    : null

  if (!data) return null

  if (servers &&
    servers.data &&
    !(servers.data.length > 0) &&
    !servers.loading &&
    !location.pathname.includes('new')) {
    navigate('new/')
  }

  const isSetupCompleted = id => {
    const server = find(serversData, server => server.id === id)
    return server.status !== 'completed'
  }

  const onConfigureClick = (id) => {
    selectOpenedServer(id)
    navigate(`/projects/${openedProject.id}/servers/new`)
  }

  return (
    <>
      <Table
        {...props}
        lastOnRight
        data={data}
        columns={columns}
      >

        <Column columnId='provider' size={1} >
          {(value, id) => (
            <Text
              small
              variant='span'
              color='primary'
            >
              {getIcon(value)}
            </Text>
          )}
        </Column>

        <Column columnId='name' size={5} >
          {(value, id) => (
            <Text
              small
              variant='span'
              color='secondVariant'
            >
              {value}
            </Text>
          )}
        </Column>

        <Column columnId='space1' size={1} />

        <Column columnId='ip' size={2} >
          {(value, id) => (
            <Text
              small
              variant='span'
              color='secondVariant'
            >
              {value}
            </Text>
          )}
        </Column>

        <Column columnId='ssh' size={1} >
          {(value, id) => (
            <Text
              small
              variant='span'
              color='secondVariant'
            >
              {value}
            </Text>
          )}
        </Column>

        <Column columnId='action' size={2} >
          {(value, id) => (
            isSetupCompleted(id) &&
            <Button
              small
              variant='icon'
              onClick={() => onConfigureClick(id)}
            >
              Configure
            </Button>
          )}
        </Column>
      </Table>
    </>
  )
}

export default DeploymentsTable
