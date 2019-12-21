import React from 'react'

import { useServers } from 'app/redux/servers'

import Aws from 'app/components/core/icons/Aws'
import Server from 'app/components/core/icons/Server'
import DigitalOcean from 'app/components/core/icons/DigitalOcean'
import get from 'lodash/get'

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
  const { serversList } = useServers()
  const serversData = serversList && serversList.data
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

  const getIcon = (brand) => {
    return get(icons, brand, (<Server />))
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
            <Button
              small
              variant='icon'
              onClick={() => console.log(id)}
            >
              VIEW DETAILS
            </Button>
          )}
        </Column>
      </Table>
    </>
  )
}

export default DeploymentsTable
