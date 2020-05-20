import React, { useMemo, useState, useEffect } from 'react'

import get from 'lodash/get'
import { navigate } from '@reach/router'

import Aws from 'app/components/core/icons/Aws'
import Server from 'app/components/core/icons/Server'
import DigitalOcean from 'app/components/core/icons/DigitalOcean'
import { Column } from 'app/components/core/Table'

import useActionsReconciliation from 'app/hooks/actionsReconciliation'

import { useEnvironments } from 'app/redux/environments'
import { useProjects } from 'app/redux/projects'

import {
  Table,
  Container,
  ContainerText,
  Text,
  Icon,
  TextWithBorder,
  Checkbox,
  ActionBar,
  Button,
  BubbleLoaders,
} from './styled'

const columns = [
  { id: 'provider', name: 'PROVIDER' },
  { id: 'name', name: 'NAME' },
  { id: 'disk', name: 'DISK' },
  { id: 'ram', name: 'RAM' },
  { id: 'ip', name: 'IP' },
  { id: 'ssh_port', name: 'PORT' },
  { id: 'environments', name: 'ENVIRONMENTS' },
  { id: 'action', name: 'LINKED' }
]

const icons = {
  aws: <Aws />,
  selfHosted: <Server />,
  digitalOcean: <DigitalOcean />,
}

const LinkServersTable = () => {
  const [tableServers, setTableServers] = useState([])
  const [listOfServersIndex, setListOfServersIndex] = useState([])
  const [listOfNewServersToLink, setListOfNewServersToLink] = useState([])
  const [hasChange, setHasChange] = useState(false)
  const [createLoading, setCreateLoading] = useState(false)

  const { openedProject } = useProjects()
  const {
    environments,
    openedEnvironment,
    fetchEnvironmentsByProjectId,
    fetchEnvironmentsById,
    linkServers
  } = useEnvironments()

  const handleChanges = (id) => {
    let serverChecked = listOfNewServersToLink.indexOf(id) !== -1

    if (serverChecked) {
      const listWithRemovedId = listOfNewServersToLink.filter(server => (server !== id))
      setListOfNewServersToLink(listWithRemovedId)
    } else {
      setListOfNewServersToLink([...listOfNewServersToLink, id])
    }
  }

  const handleServers = (serversData, environment) => {
    const serversLinkedData = serversData
      .filter(server => (server.linked === true))
      .map(server => (server.id))

    setListOfServersIndex(environment.servers.map(server => (server.id)))
    setListOfNewServersToLink(serversLinkedData)
  }

  const handleCheckboxAction = (id) => {
    const newServers = tableServers.map(server => {
      if (server.id === id) {
        server.linked = !server.linked
      }

      return server
    })

    setTableServers(newServers)
    handleChanges(id)
  }

  const handleCheckboxValueById = (id) => {
    const [server] = tableServers.filter(server => (server.id === id))
    return server.linked
  }

  const handleCancel = (event) => {
    event.preventDefault()
    navigate(`/projects/${openedProject.id}/environments/`)
  }

  const handleSubmit = () => {
    const linkedServers = tableServers
      .filter(server => (server.linked === true))
      .map(server => (server.id))

    const { data: { id, name } } = openedEnvironment
    const submitData = {
      'id': id,
      'name': name,
      'servers': linkedServers
    }

    linkServers(id, submitData)
    setCreateLoading(true)
  }

  const handleTableServers = (servers, environment) => {
    if (servers && environment) {
      let linkedServersID = environment.servers.map(server => (server.id))

      let serversData = servers.map((server) => (
        {
          provider: 'Self-hosting',
          name: server.hostname,
          disk: '0GB',
          ram: '0GB',
          ip: server.ip_address,
          id: server.id,
          ssh_port: server.ssh_port,
          environments: '1',
          linked: (linkedServersID.indexOf(server.id) !== -1),
        })
      )

      setTableServers(serversData)
      handleServers(serversData, environment)
    }
  }

  const getParameter = (entryPoint) => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    return splitedMatch[splitedMatch.length - 1]
  }

  const getIcon = (brand) => get(icons, brand, (<Server />))

  const servers = useActionsReconciliation(openedProject.servers, 'servers')

  useEffect(() => {
    const getLength = listOfServersIndex.length === listOfNewServersToLink.length
    const getDiff = listOfNewServersToLink.filter(server => (listOfServersIndex.indexOf(server) === -1))

    if (getDiff.length === 0 && getLength) {
      setHasChange(false)
    } else {
      setHasChange(true)
    }
  }, [listOfServersIndex, listOfNewServersToLink])

  useMemo(() => {
    handleTableServers(servers, openedEnvironment.data)
  }, [openedProject.servers, openedEnvironment.data])

  useEffect(() => {
    if (environments.success) {
      const environmentId = Number(getParameter('/environments/[0-9]+'))
      fetchEnvironmentsById(environmentId)
    }

    setCreateLoading(false)
  }, [environments.error, environments.success])

  useEffect(() => {
    const environmentId = Number(getParameter('/environments/[0-9]+'))

    fetchEnvironmentsById(environmentId)
    fetchEnvironmentsByProjectId()
  }, [])

  return (
    <Container>
      <Table
        lastOnRight
        data={tableServers}
        columns={columns}
      >
        <Column columnId='provider' size={2}>
          {
            (value) => (
              <ContainerText>
                <Icon>{getIcon(value)}</Icon>
                <Text color='secondVariant'>{value}</Text>
              </ContainerText>
            )
          }
        </Column>
        <Column columnId='name' size={2} >
          {
            (value) => (
              <Text color='secondVariant'>{value}</Text>
            )
          }
        </Column>
        <Column columnId='disk' size={2} >
          {
            (value) => (
              <Text color='secondVariant'>{value}</Text>
            )
          }
        </Column>
        <Column columnId='ram' size={2} >
          {
            (value) => (
              <Text color='secondVariant'>{value}</Text>
            )
          }
        </Column>
        <Column columnId='ip' size={2} >
          {
            (value) => (
              <Text color='secondVariant'>{value}</Text>
            )
          }
        </Column>
        <Column columnId='ssh_port' size={2} >
          {
            (value) => (
              <Text color='secondVariant'>{value}</Text>
            )
          }
        </Column>
        <Column columnId='environments' size={2} >
          {
            (value) => (
              <TextWithBorder color='secondVariant'>{value}</TextWithBorder>
            )
          }
        </Column>
        <Column columnId='action' size={2} >
          {
            (value, id) => (
              <Checkbox
                checked={handleCheckboxValueById(id)}
                callback={() => handleCheckboxAction(id)}
                onChange={() => {}}
              />
            )
          }
        </Column>
      </Table>
      <ActionBar>
        <Button
          small
          disabled={!hasChange || createLoading}
          onClick={handleCancel}
          borderOpacity={0.8}
          color={'primary'}
          background={'transparent'}
          variant={'outlined'}
        >CANCEL</Button>
        <Button
          small
          borderOpacity='0.8'
          disabled={!hasChange || createLoading}
          onClick={handleSubmit}
        >
          { (createLoading ? 'CONFIRMING' : 'CONFIRM') }
          { createLoading && <BubbleLoaders color={'secondaryVariant'} size={2} />}
        </Button>
      </ActionBar>
    </Container>
  )
}

export default LinkServersTable
