import React, { useMemo, useState, useEffect } from 'react'

// import get from 'lodash/get'
import { navigate } from '@reach/router'

import Button from 'app/components/core/newButton'
import ListTable from 'app/components/core/ListTable'
import FirstCell from 'app/components/core/ListTable/FirstCell'
import MaterialCheckbox from 'app/components/core/MaterialCheckbox'

import { getColor } from 'app/helpers/theme'

import { useEnvironments } from 'app/redux/environments'
import { useProjects } from 'app/redux/projects'

import {
  ActionContainer,
  ButtonsContainer,
  BubbleLoaders
} from './styled'

const LinkServersTable = () => {
  const [tableServers, setTableServers] = useState([])
  const [tableServersOriginal, setTableServersOriginal] = useState([])
  const [listOfProjectServersIndexes, setListOfProjectServersIndexes] = useState([])
  const [listOfNewServersToLink, setListOfNewServersToLink] = useState([])
  const [allChecked, setAllChecked] = useState(false)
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

  const getListOfLinkedServers = (servers) => {
    return servers
      .filter(server => (server.linked === true))
      .map(server => (server.id))
  }

  const handleCheckboxFather = () => {
    const allServersChecked = !allChecked

    const newServersToLink = tableServers.map(server => ({ ...server, linked: allServersChecked }))

    let newTableServers = allServersChecked ? newServersToLink : tableServersOriginal

    setAllChecked(allServersChecked)
    setListOfNewServersToLink(getListOfLinkedServers(newTableServers))
    setTableServers(newTableServers)
  }

  const handleCheckboxRow = (id) => {
    const newServers = tableServers.map(server => {
      return (server.id === id) ? { ...server, linked: !server.linked } : server
    })

    setTableServers(newServers)
    handleChanges(id)
  }

  const handleChanges = (id) => {
    const serverChecked = listOfNewServersToLink.indexOf(id) !== -1

    if (serverChecked) {
      const listWithRemovedId = listOfNewServersToLink.filter(server => (server !== id))
      setListOfNewServersToLink(listWithRemovedId)
    } else {
      setListOfNewServersToLink([...listOfNewServersToLink, id])
    }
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

  const handleServers = (servers) => {
    const serversLinkedData = servers
      .filter(server => (server.linked))
      .map(server => (server.id))

    setListOfProjectServersIndexes(servers.map(server => (server.id)))
    setListOfNewServersToLink(serversLinkedData)
  }

  const handleTableServers = (projectServers, environment) => {
    if (projectServers && environment) {
      const linkedServersID = environment.servers.map(server => (server.id))

      const tableServers = projectServers.map((server) => (
        {
          provider: 'Self-hosting',
          name: server.hostname,
          ip: server.ip_address,
          id: server.id,
          ssh_port: server.ssh_port,
          environments: '1',
          linked: (linkedServersID.indexOf(server.id) !== -1),
        })
      )

      handleServers(tableServers)
      setTableServersOriginal(tableServers)
      setTableServers(tableServers)
    }
  }

  const loadingData = (tableServers && tableServers.length > 0) || false
  const data = loadingData ? tableServers : []

  const actions = data => (
    <ActionContainer>
      <MaterialCheckbox
        key={data.row.id}
        isChecked={data.row.original.linked}
        onClick={() => handleCheckboxRow(data.row.original.id)}
        disabled={createLoading}
      />
    </ActionContainer>
  )

  const columns = [
    {
      accessor: 'provider',
      Header: 'PROVIDER',
      Cell: data => <FirstCell key={data.row.id} color={getColor('server')} icon={'selfHosted'} value={data.value} />
    },
    { accessor: 'name', Header: 'NAME' },
    { accessor: 'ip', Header: 'IP ADDRESS' },
    { accessor: 'ssh_port', Header: 'SSH PORT' },
    { accessor: 'environments', Header: 'ENVIRONMENTS' },
    {
      accessor: 'action',
      Header: <>
        <ActionContainer>
          <MaterialCheckbox
            isChecked={allChecked}
            onClick={() => handleCheckboxFather()}
            stroke
            disabled={createLoading}
          />
        </ActionContainer>
      </>,
      Cell: data => actions(data)
    },
  ]

  const getParameter = (entryPoint) => {
    const href = window.location.href
    const matchId = href.match(`${entryPoint}`)
    const splitedMatch = matchId ? matchId[0].split('/') : []

    return splitedMatch[splitedMatch.length - 1]
  }

  useEffect(() => {
    const isSameSize = listOfProjectServersIndexes.length === listOfNewServersToLink.length
    const savedServersIndex = getListOfLinkedServers(tableServersOriginal)

    const getDiff = savedServersIndex.length !== listOfNewServersToLink.length

    setAllChecked(isSameSize)
    setHasChange(getDiff)
  }, [listOfProjectServersIndexes, listOfNewServersToLink])

  useMemo(() => {
    handleTableServers(openedProject.servers, openedEnvironment.data)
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
    <>
      <ListTable
        columns={columns}
        data={data}
        loading={!loadingData}
        color={getColor('environment')}
        hoverColor={getColor('lightEnvironment')}
      />
      <ButtonsContainer>
        <Button
          type={'white'}
          btnfooter
          small
          disabled={!hasChange || createLoading}
          onClick={handleCancel}
        >CANCEL</Button>
        <Button
          btnfooter
          small
          disabled={!hasChange || createLoading}
          onClick={handleSubmit}
        >
          { (createLoading ? 'CONFIRMING' : 'CONFIRM') }
          { createLoading && <BubbleLoaders color={'secondaryVariant'} size={2} />}
        </Button>
      </ButtonsContainer>
    </>
  )
}

export default LinkServersTable
