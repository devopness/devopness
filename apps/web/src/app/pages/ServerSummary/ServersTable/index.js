import React from 'react'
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

const mockData = [
  {
    id: '1id',
    provider: 'aws',
    name: 'Staging DVPN',
    ip: '192.231.147.231',
    ssh: '22',
    action: 'view details',
  },
  {
    id: '2id',
    provider: 'selfHosted',
    name: 'Local 1234',
    ip: '18.231.147.231',
    ssh: '22',
    action: 'view details',
  },
  {
    id: '3id',
    provider: 'digitalOcean',
    name: 'other Server Name',
    ip: '18.231.147.231',
    ssh: '22',
    action: 'view details',
  },
  {
    id: '4id',
    provider: 'digitalOcean',
    name: 'Mobile DVPN',
    ip: '18.231.147.231',
    ssh: '22',
    action: 'view details',
  },
  {
    id: '5id',
    provider: 'aws',
    name: 'Local Intitutional',
    ip: '18.231.147.231',
    ssh: '22',
    action: 'view details',
  },
]

const columns = [
  { id: 'provider', name: 'Provider' },
  { id: 'name', name: 'Name' },
  { id: 'space1', name: '' },
  { id: 'ip', name: 'ip address' },
  { id: 'ssh', name: 'SSH PORT' },
  { id: 'action', name: 'Action' },
]

const DeploymentsTable = (props) => {
  const data = mockData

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
